package routes

import (
	"github.com/gin-gonic/gin"
	"github.com/kimdwan/bnv_lite/src/pkgs/controllers"
)

func UserRouter(router *gin.Engine) {

	// 회원가입이 아직 안된 유저를 위한 라우터
	userrouter := router.Group("user")

	userrouter.POST("signup", controllers.UserSignUpController)
	userrouter.POST("login", controllers.UserLoginController)
}
