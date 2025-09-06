package controllers

import (
	"fmt"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/gorilla/websocket"
	"github.com/kimdwan/bnv_lite/src/dtos"
	"github.com/kimdwan/bnv_lite/src/pkgs/services"
)

// websokcet 연결 확인
func WebsocketUserComputerNumberController(ctx *gin.Context) {

	// websokcet 연결
	conn, err := services.WebsokcetParseRouterService(ctx)
	if err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadGateway)
		return
	}

	// 클라이언트 파싱
	computer_number_dto, err := services.WebsocketParseClientService[dtos.WebsocketComputerNumberDto](conn)
	if err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 연결 후 검증
	defer conn.Close()
	for {
		var (
			writeMessage []byte
			errorStatus  int
			err          error
		)

		if errorStatus, err = services.WebsocketUserComputerNumberService(computer_number_dto, &writeMessage); err != nil {
			fmt.Println(err.Error())
			ctx.AbortWithStatus(errorStatus)
			return
		}

		if err = conn.WriteMessage(websocket.TextMessage, writeMessage); err != nil {
			fmt.Println("시스템 오류: ", err.Error())
			ctx.AbortWithStatus(http.StatusInternalServerError)
			return
		}

		time.Sleep(time.Duration(5) * time.Second)
	}
}
