package middlewares

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"os"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"github.com/kimdwan/bnv_lite/settings"
	"github.com/kimdwan/bnv_lite/src/dtos"
	"github.com/kimdwan/bnv_lite/src/models"
	"gorm.io/gorm"
)

func AuthJwtTokenMiddleware() gin.HandlerFunc {
	return func(ctx *gin.Context) {

		// jwt 토큰 읽기
		var (
			access_token string
			err          error
		)

		if access_token, err = ctx.Cookie("Authorization"); err != nil {
			fmt.Println("시스템 오류: ", err.Error())
			ctx.AbortWithStatus(http.StatusUnauthorized)
			return
		}

		// jwt 토큰 인증
		var (
			access_secret_key string = os.Getenv("JWT_ACCESS_SECRET")
			payload           dtos.Payload
			counts            int = 0
		)

		if err = AuthJwtTokenCheckJwtTokensMiddlewareFunc(access_token, access_secret_key, &payload, &counts); err != nil {
			fmt.Println("시스템 오류: ", err.Error())
			ctx.AbortWithStatus(http.StatusUnauthorized)
			return
		}

		// 문제 있다면 refresh 검증
		if counts == 1 {
			var (
				computer_number string   = ctx.GetHeader("User-Computer-Number")
				db              *gorm.DB = settings.DB
				user            models.User
			)
			c, cancel := context.WithTimeout(context.Background(), time.Second*100)
			defer cancel()

			if computer_number == "" {
				fmt.Println("컴퓨터 넘버가 존재하지 않습니다")
				ctx.AbortWithStatus(http.StatusUnauthorized)
				return
			}

			// refresh 토큰 가져오기
			if err = AuthJwtTokenGetRefreshTokenMiddlewareFunc(c, db, &user, computer_number); err != nil {
				fmt.Println(err.Error())
				ctx.AbortWithStatus(http.StatusUnauthorized)
				return
			}

			// refresh 검증
			var (
				refresh_secret_key string = os.Getenv("JWT_REFRESH_SECRET")
			)
			if err = AuthJwtTokenCheckJwtTokensMiddlewareFunc(*user.User_refersh_token, refresh_secret_key, &payload, &counts); err != nil {
				fmt.Println(err.Error())
				ctx.AbortWithStatus(http.StatusUnauthorized)
				return
			}

			// new access token 검증
			var (
				access_secret_time string = os.Getenv("JWT_ACCESS_TIME")
			)
			if err = AuthJwtTokenNewAccessTokeMiddlewareFunc(ctx, c, db, access_secret_key, access_secret_time, &payload, &user); err != nil {
				fmt.Println(err.Error())
				ctx.AbortWithStatus(http.StatusInternalServerError)
				return
			}
		}

		// payload를 직렬화 후 넘기기
		payload_byte, err := json.Marshal(&payload)
		if err != nil {
			fmt.Println("시스템 오류: ", err.Error())
			ctx.AbortWithStatus(http.StatusInternalServerError)
			return
		}

		ctx.Set("payload_byte", string(payload_byte))
		ctx.Next()
	}
}

// jwt 토큰 인증
func AuthJwtTokenCheckJwtTokensMiddlewareFunc(jwt_token string, jwt_secret_key string, payload *dtos.Payload, counts *int) (err error) {

	tokens, err := jwt.Parse(jwt_token, func(t *jwt.Token) (interface{}, error) {
		if _, ok := t.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, fmt.Errorf("HS256으로 만들어진 JWT 토큰이 아닙니다")
		}
		return []byte(jwt_secret_key), nil
	})

	if err != nil {
		if errors.Is(err, jwt.ErrTokenExpired) {
			if *counts == 0 {
				fmt.Println("access token의 시간이 만료되었습니다 리프레쉬 검증에 들어갑니다")
				*counts += 1
				return nil
			} else {
				return errors.New("refresh 토큰도 시간이 만료했습니다 다시 로그인 해주세요")
			}
		} else {
			fmt.Println("시스템 오류: ", err.Error())
			return fmt.Errorf("jwt 토큰을 파싱하는데 서버에 오류가 발생했습니다")
		}
	}

	if claims, ok := tokens.Claims.(jwt.MapClaims); ok {
		if payload_str, ok := claims["payload"]; ok {

			payload_byte, err := json.Marshal(&payload_str)
			if err != nil {
				fmt.Println("시스템 오류: ", err.Error())
				return errors.New("payload를 직렬화 하는데 오류가 발생했습니다")
			}

			if err = json.Unmarshal(payload_byte, payload); err != nil {
				fmt.Println("시스템 오류: ", err.Error())
				return errors.New("payload를 역직렬화 하는데 오류가 발생했습니다")
			}

		} else {
			return fmt.Errorf("claims안에 payload가 들어있지 않습니다")
		}
	} else {
		return fmt.Errorf("claims을 파싱하는데 오류가 발생했습니다")
	}

	return nil

}

// jwt 토큰 검증 refresh 검증
func AuthJwtTokenGetRefreshTokenMiddlewareFunc(c context.Context, db *gorm.DB, user *models.User, computer_number string) (err error) {

	result := db.WithContext(c).Where("computer_number_1 = ?", computer_number).First(user)
	if result.Error != nil {
		if errors.Is(result.Error, gorm.ErrRecordNotFound) {
			return errors.New("클라이언트에서 보낸 computer_number는 잘못되었습니다")
		} else {
			fmt.Println("시스템 오류: ", result.Error.Error())
			return errors.New("computer_number에 해당하는 데이터베이스를 찾는데 오류가 발생했습니다")
		}
	}

	return nil
}

func AuthJwtTokenNewAccessTokeMiddlewareFunc(ctx *gin.Context, c context.Context, db *gorm.DB, access_secret_key string, access_secret_time_str string, payload *dtos.Payload, user *models.User) error {

	// 시간 파싱
	access_time, err := strconv.Atoi(access_secret_time_str)
	if err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return errors.New("jwt의 access token의 시간을 파싱하는데 오류가 발생했습니다")
	}

	// 새로운 access token 발급
	new_access_token_str := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"exp":     time.Now().Add(time.Duration(access_time) * time.Second).Unix(),
		"payload": payload,
	})

	new_access_token, err := new_access_token_str.SignedString([]byte(access_secret_key))
	if err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return errors.New("jwt의 새로운 access token을 발급하는데 오류가 발생했습니다")
	}

	// 새로운 access token을 업데이트 한다
	user.User_access_token = &new_access_token
	result := db.WithContext(c).Save(&user)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("새로운 access token을 저장하는데 오류가 발생했습니다")
	}
	ctx.SetSameSite(http.SameSiteLaxMode)
	ctx.SetCookie("Authorization", new_access_token, 24*60*60, "", "", false, true)

	return nil
}
