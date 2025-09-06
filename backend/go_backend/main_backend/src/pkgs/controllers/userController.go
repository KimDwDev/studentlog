package controllers

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"github.com/kimdwan/bnv_lite/src/dtos"
	"github.com/kimdwan/bnv_lite/src/pkgs/services"
)

// 회원가입
func UserSignUpController(ctx *gin.Context) {

	var (
		body        *dtos.UserSignUpdto
		errorStatus int
		err         error
	)

	// 클라리언트에서 보낸 폼을 파싱함
	if body, err = services.UserParseBodyService[dtos.UserSignUpdto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 유저를 회원가입 시킴
	if errorStatus, err = services.UserSignUpService(body); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusCreated, gin.H{
		"message": "회원가입이 완료되었습니다.",
	})
}

// 로그인
func UserLoginController(ctx *gin.Context) {
	var (
		body            *dtos.UserLoginDto
		access_token    string
		computer_number uuid.UUID
		message         string
		errorStatus     int
		err             error
	)

	// 클라이언트에서 보낸 폼을 파싱한다.
	if body, err = services.UserParseBodyService[dtos.UserLoginDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 데이터 베이스에 저장하고 받아온다.
	if errorStatus, err = services.UserLoginService(body, &access_token, &computer_number, &message); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.SetSameSite(http.SameSiteLaxMode)
	// 후에 secure을 true로 하는 방안 고민
	ctx.SetCookie("Authorization", access_token, 24*60*60, "", "", false, true)
	ctx.JSON(http.StatusOK, gin.H{
		"message":         message,
		"computer_number": computer_number,
	})
}
