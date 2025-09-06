package routes

import (
	"github.com/gin-gonic/gin"
	"github.com/kimdwan/bnv_lite/src/pkgs/controllers"
)

func WebsocketRouter(router *gin.Engine) {

	websocketrouter := router.Group("ws")

	// 유저 관리용 웹소켓
	userwebsocketrouter := websocketrouter.Group("user")

	userwebsocketrouter.GET("computernumber", controllers.WebsocketUserComputerNumberController)

}
