package services

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
	"github.com/kimdwan/bnv_lite/settings"
	"github.com/kimdwan/bnv_lite/src/dtos"
	"github.com/kimdwan/bnv_lite/src/models"
	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

// user controller가 사용하는 body 파싱 서비스
func UserParseBodyService[T dtos.UserSignUpdto | dtos.UserLoginDto](ctx *gin.Context) (*T, error) {

	var (
		body T
		err  error
	)

	if err = ctx.ShouldBindJSON(&body); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return nil, errors.New("(json) 바디 클라이언트 폼을 파싱하는데 오류가 발생했습니다")
	}

	validate := validator.New()
	if err = validate.Struct(body); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return nil, errors.New("(validate) 바디 클라이언트 폼을 검증하는데 오류가 발생했습니다")
	}

	return &body, nil
}

// 유저가 회원가입을 할때 사용하는 서비스
func UserSignUpService(body *dtos.UserSignUpdto) (int, error) {

	var (
		db          *gorm.DB = settings.DB
		new_user    models.User
		errorStatus int
		err         error
	)

	// 백엔드 시간 제한
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 이메일 체크
	if errorStatus, err = UserSignUpCheckUserEmailFunc(c, db, body); err != nil {
		return errorStatus, err
	}

	// 나이 체크
	if errorStatus, err = UserSignUpCheckUserBirthdayFunc(body); err != nil {
		return errorStatus, err
	}

	// 새로운 데이터 베이스 저장
	if errorStatus, err = UserSignUpCreateUserFunc(c, db, body, &new_user); err != nil {
		return errorStatus, err
	}

	// 타입을 확인후 각각에 맞게 데이터베이스 저장
	// 추가적으로 학생, 관리자도 만들 예정
	if body.User_type == "TEACHER" {
		if err = UserSignUpMakeTeacherFunc(c, db, &new_user); err != nil {
			return http.StatusInternalServerError, err
		}
	}

	return 0, nil
}

// 회원 가입시 이메일 중복성 체크
func UserSignUpCheckUserEmailFunc(c context.Context, db *gorm.DB, body *dtos.UserSignUpdto) (int, error) {

	var (
		check_user models.User
	)

	result := db.WithContext(c).Where("user_email = ?", body.Email).First(&check_user)
	if result.Error != nil {
		if !errors.Is(result.Error, gorm.ErrRecordNotFound) {
			fmt.Println("시스템 오류: ", result.Error.Error())
			return http.StatusInternalServerError, errors.New("데이터 베이스에서 이메일을 찾는 중 오류가 발생했습니다")
		}
	} else {
		return http.StatusNotAcceptable, errors.New("이미 존재하는 이메일입니다")
	}

	return 0, nil
}

// 유저 생일 체크
func UserSignUpCheckUserBirthdayFunc(body *dtos.UserSignUpdto) (int, error) {
	nowDate := time.Now()

	userBirthDay, err := time.Parse("2006-01-02", body.User_birthday)
	if err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusInternalServerError, errors.New("유저의 생일을 파싱하는데 오류가 발생했습니다")
	}

	age := nowDate.Year() - userBirthDay.Year()
	if nowDate.YearDay() < userBirthDay.YearDay() {
		age-- // 생일이 아직 지나지 않은 경우, 나이에서 1살을 뺀다
	}

	if body.User_type == "STUDENT" {
		if age < 14 || age > 19 {
			return http.StatusNotExtended, errors.New("학생은 만 14 ~ 19세만 가입이 가능하다")
		}
	} else if body.User_type == "TEACHER" {
		if age < 20 {
			return http.StatusNotImplemented, errors.New("선생님은 만 20세 이상만 가입이 가능하다")
		}
	}

	return 0, nil
}

// 비밀번호 해쉬화 하고 데이터 저장
func UserSignUpCreateUserFunc(c context.Context, db *gorm.DB, body *dtos.UserSignUpdto, new_user *models.User) (int, error) {

	var (
		err error
	)

	// 이메일 저장
	new_user.User_email = body.Email

	// 비밀번호 해쉬화 후 저장
	var (
		hash       []byte
		saltRounds int = 10
	)

	if hash, err = bcrypt.GenerateFromPassword([]byte(body.Password), saltRounds); err != nil {
		return http.StatusInternalServerError, errors.New("비밀번호를 해쉬화 하는데 오류가 발생했습니다")
	}

	new_user.User_hash = hash

	// 유저 타입 저장
	new_user.User_type = body.User_type

	// 유저 생일이 적합하지를 파악하는 함수
	if new_user.User_birthday, err = time.Parse("2006-01-02", body.User_birthday); err != nil {
		return http.StatusInternalServerError, errors.New("유저의 생일을 년월일에 맞게 파싱하는데 오류가 발생했습니다")
	}

	if time.Now().Truncate(time.Hour * 24).Before(new_user.User_birthday) {
		return http.StatusNotExtended, errors.New("유저의 생일을 확인하십시오")
	}

	// 유저 이름 저장
	new_user.User_name = body.User_name

	// 데이터 베이스에 저장
	result := db.WithContext(c).Create(new_user)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스에 새로운 유저를 생성하는데 오류가 발생했습니다")
	}

	return 0, nil
}

// 선생님 회원가입시 거치는 로직
func UserSignUpMakeTeacherFunc(c context.Context, db *gorm.DB, new_user *models.User) error {
	var (
		new_teacher     models.Teacher
		system_statuses []string = strings.Split(os.Getenv("DATABASE_TEACHER_ACTIVE"), ",")
	)

	// 기본 설정 저장
	new_teacher.User_id = new_user.User_id
	new_teacher.Status = system_statuses[len(system_statuses)-1]

	result := db.WithContext(c).Create(&new_teacher)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("데이터 베이스에 선생님 정보를 저장하는데 오류가 발생했습니다")
	}

	return nil
}

// 로그인 로직
func UserLoginService(body *dtos.UserLoginDto, access_token *string, computer_number *uuid.UUID, message *string) (int, error) {
	var (
		db          *gorm.DB = settings.DB
		user        models.User
		errorStatus int
		err         error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 이메일과 비밀번호를 확인하는 로직
	if errorStatus, err = UserLoginCheckEmailAndPasswordFunc(c, db, body, &user); err != nil {
		return errorStatus, err
	}

	if user.Computer_number_1 != nil {
		*message = "다른 컴퓨터에 로그인되어있습니다 기존의 컴퓨터를 로그아웃 하고 로그인 합니다."
	} else {
		*message = "로그인 합니다."
	}

	// 데이터 베이스에 저장하기
	if errorStatus, err = UserLoginSaveFunc(c, db, &user, access_token, computer_number); err != nil {
		return errorStatus, err
	}

	return 0, nil

}

// 이메일과 비밀번호 확인
func UserLoginCheckEmailAndPasswordFunc(c context.Context, db *gorm.DB, body *dtos.UserLoginDto, user *models.User) (int, error) {

	result := db.WithContext(c).Where("user_type = ? AND user_email = ?", body.User_type, body.Email).First(user)

	// 이메일 확인
	if result.Error != nil {
		if errors.Is(result.Error, gorm.ErrRecordNotFound) {
			return http.StatusNotFound, errors.New("이메일을 찾을수가 없습니다")
		} else {
			fmt.Println("시스템 오류: ", result.Error.Error())
			return http.StatusInternalServerError, errors.New("데이터 베이스에서 유저 이메일에 해당하는 데이터 베이스를 찾는데 오류가 발생했습니다")
		}
	}

	// 비밀번호 확인
	if err := bcrypt.CompareHashAndPassword(user.User_hash, []byte(body.Password)); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusNotAcceptable, errors.New("비밀번호가 다릅니다")
	}

	return 0, nil
}

// jwt 토큰을 만들고 확인하기
func UserLoginSaveFunc(c context.Context, db *gorm.DB, user *models.User, access_token *string, computer_number *uuid.UUID) (int, error) {

	var (
		jwt_secret_keys []string = []string{
			os.Getenv("JWT_ACCESS_SECRET"),
			os.Getenv("JWT_REFRESH_SECRET"),
		}
		jwt_time_strs []string = []string{
			os.Getenv("JWT_ACCESS_TIME"),
			os.Getenv("JWT_REFRESH_TIME"),
		}
		jwt_tokens []string
		payload    dtos.Payload = dtos.Payload{
			User_id: user.User_id,
			Sub: dtos.Sub{
				Email:     user.User_email,
				User_type: user.User_type,
			},
		}
		err error
	)

	// jwt 토큰 만들고 access token 부여하기
	for idx, jwt_secret_key := range jwt_secret_keys {
		var (
			jwt_token string
		)

		if err = UserLoginMakeJwtTokenFunc(jwt_secret_key, &payload, jwt_time_strs[idx], &jwt_token); err != nil {
			fmt.Println("시스템 오류: ", err.Error())
			return http.StatusInternalServerError, err
		}

		jwt_tokens = append(jwt_tokens, jwt_token)
	}

	*access_token = jwt_tokens[0]

	// 만들고 저장하기
	if err = UserLoginSaveDataFunc(c, db, jwt_tokens, computer_number, user); err != nil {
		return http.StatusInternalServerError, err
	}

	return 0, nil
}

func UserLoginMakeJwtTokenFunc(secret_key string, payload *dtos.Payload, jwt_time_str string, jwt_token *string) error {

	// 시간 파싱하기
	jwt_time, err := strconv.Atoi(jwt_time_str)
	if err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return errors.New("시간을 파싱하는데 오류가 발생했습니다")
	}

	// jwt token 스트링 만들기
	jwt_token_str := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
		"exp":     time.Now().Add(time.Duration(jwt_time) * time.Second).Unix(),
		"payload": payload,
	})

	// jwt token 만들기
	if *jwt_token, err = jwt_token_str.SignedString([]byte(secret_key)); err != nil {
		return errors.New("jwt 토큰을 만드는데 오류가 발생했습니다")
	}

	return nil
}

// 컴퓨터 번호도 만들고 데이터 베이스에 이 정보 저장하기
func UserLoginSaveDataFunc(c context.Context, db *gorm.DB, jwt_tokens []string, computer_number *uuid.UUID, user *models.User) error {

	// 컴퓨터 번호 만들기
	*computer_number = uuid.New()

	// 유저 데이터 베이스에 저장하기
	user.User_access_token = &jwt_tokens[0]
	user.User_refersh_token = &jwt_tokens[1]
	user.Computer_number_1 = computer_number

	if result := db.WithContext(c).Save(user); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("유저 아이디를 업데이트 하는데 오류가 발생했습니다")
	}

	return nil
}
