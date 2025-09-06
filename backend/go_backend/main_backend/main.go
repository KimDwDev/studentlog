package main

import (
	"os"

	"github.com/gin-gonic/gin"
	"github.com/kimdwan/bnv_lite/settings"
	"github.com/kimdwan/bnv_lite/src/middlewares"
	"github.com/kimdwan/bnv_lite/src/pkgs/routes"
)

func init() {
	settings.LoadDotenv()
	settings.LoadDatabase()
	settings.MigrateDatabase()
}

func main() {
	var (
		port string = os.Getenv("GO_PORT")
	)
	if port == "" {
		panic("환경변수에 port번호를 입력하지 않았습니다.")
	}

	router := gin.Default()
	// 기본 설정
	router.Use(gin.Logger())
	router.Use(middlewares.CorsMiddleware())

	// 라우터
	routes.UserRouter(router)
	routes.AuthRouter(router)
	routes.WebsocketRouter(router)

	router.Run(port)
}
