package middlewares

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/kimdwan/bnv_lite/settings"
	"github.com/kimdwan/bnv_lite/src/dtos"
	"github.com/kimdwan/bnv_lite/src/models"
	"gorm.io/gorm"
)

func AuthCheckTeacherMiddleware() gin.HandlerFunc {
	return func(ctx *gin.Context) {
		var (
			payload     *dtos.Payload
			teacher     models.Teacher
			errorStatus int
			err         error
		)

		// payload 파싱
		if payload, err = AuthCheckTeacherParsePayloadFunc(ctx); err != nil {
			fmt.Println(err.Error())
			ctx.AbortWithStatus(http.StatusBadRequest)
			return
		}

		// 기간 확인
		if errorStatus, err = AuthCheckTeacherCheckStatusFunc(&teacher, payload); err != nil {
			fmt.Println(err.Error())
			ctx.AbortWithStatus(errorStatus)
			return
		}

		// 다음 로직에 티쳐 아이디 전달
		ctx.Set("teacher_id", teacher.Teacher_id.String())
		ctx.Next()

	}
}

// payload 파싱
func AuthCheckTeacherParsePayloadFunc(ctx *gin.Context) (*dtos.Payload, error) {
	var (
		payload_byte string = ctx.GetString("payload_byte")
		payload      dtos.Payload
		err          error
	)

	if err = json.Unmarshal([]byte(payload_byte), &payload); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return nil, errors.New("payload를 파싱하는데 오류가 발생했습니다")
	}

	return &payload, nil
}

// 선생님이 사용가능한지 확인하는 로직
func AuthCheckTeacherCheckStatusFunc(teacher *models.Teacher, payload *dtos.Payload) (int, error) {
	var (
		db *gorm.DB = settings.DB
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 선생님 여부
	if payload.Sub.User_type != "TEACHER" {
		return http.StatusBadGateway, errors.New("선생님만 이용 가능한 서비스 입니다")
	}

	// 데이터 찾기
	result := db.WithContext(c).Where("user_id = ?", payload.User_id).First(teacher)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스 에서 선생님을 찾는데 오류가 발생했습니다")
	}

	// 선생님 사용 가능한지 여부
	var (
		system_statuses []string = strings.Split(os.Getenv("DATABASE_TEACHER_ACTIVE"), ",")
	)
	if teacher.Status == system_statuses[1] {
		return http.StatusForbidden, errors.New("선생님 확인 등록을 하셔야 이용 가능한 서비스 입니다")
	} else {
		if !time.Now().Before(*teacher.End_date) {
			teacher.Status = system_statuses[1]
			teacher.Start_date = nil
			teacher.End_date = nil

			if result = db.WithContext(c).Save(teacher); result.Error != nil {
				fmt.Println("시스템 오류: ", result.Error.Error())
				return http.StatusInternalServerError, errors.New("데이터 베이스에 저장하는데 오류가 발생했습니다")
			}
			return http.StatusExpectationFailed, errors.New("기간이 만료 되었습니다 다시 확인해주세요")
		}
	}

	return 0, nil

}
