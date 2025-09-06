package services

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/gorilla/websocket"
	"github.com/kimdwan/bnv_lite/settings"
	"github.com/kimdwan/bnv_lite/src/dtos"
	"github.com/kimdwan/bnv_lite/src/models"
	"gorm.io/gorm"
)

func WebsokcetParseRouterService(ctx *gin.Context) (*websocket.Conn, error) {

	upgrader := websocket.Upgrader{
		ReadBufferSize:  1024,
		WriteBufferSize: 1024,
	}

	// router 검증
	upgrader.CheckOrigin = func(r *http.Request) bool {
		var (
			origin               = r.Header.Get("Origin")
			allowed_host_names   = strings.Split(os.Getenv("GO_ALLOWED_HOST_NAMES"), ",")
			allowed_host_ports   = strings.Split(os.Getenv("GO_ALLOWED_HOST_PORTS"), ",")
			allowed_host_schemes = strings.Split(os.Getenv("GO_ALLOWED_HOST_SCHEME"), ",")
		)

		parseUrl, err := url.Parse(origin)
		if err != nil {
			fmt.Println("시스템 오류: ", err.Error())
			return false
		}

		// scheme 비교
		var (
			isAllowedScheme bool = false
		)
		parseScheme := parseUrl.Scheme
		for _, allowed_host_scheme := range allowed_host_schemes {
			if parseScheme == allowed_host_scheme {
				isAllowedScheme = true
				break
			}
		}
		if !isAllowedScheme {
			fmt.Println("시스템 오류: host의 scheme를 확인하세요")
			return false
		}

		// 호스트 이름 비교
		var (
			isAllowedHostName bool = false
		)
		parseHostName := parseUrl.Hostname()
		for _, allowed_host_name := range allowed_host_names {
			if parseHostName == allowed_host_name {
				isAllowedHostName = true
				break
			}
		}
		if !isAllowedHostName {
			fmt.Println("시스템 오류: host의 이름을 확인하세요")
			return false
		}

		// 포트 번호 비교
		var (
			isAllowedPort bool = false
		)
		parsePort := parseUrl.Port()
		for _, allowed_host_port := range allowed_host_ports {
			if parsePort == allowed_host_port {
				isAllowedPort = true
				break
			}
		}
		if !isAllowedPort {
			fmt.Println("시스템 오류: host의 포트번호를 확인하세요")
			return false
		}

		return true
	}

	conn, err := upgrader.Upgrade(ctx.Writer, ctx.Request, nil)
	if err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return nil, errors.New("websocket을 연결하는데 오류가 발생했습니다")
	}

	return conn, nil

}

func WebsocketParseClientService[T dtos.WebsocketComputerNumberDto](conn *websocket.Conn) (*T, error) {
	var (
		websocketSendData T
	)

	messageType, data, err := conn.ReadMessage()
	if err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return nil, errors.New("websocket에서 보낸 데이터를 읽는데 오류가 발생했습니다")
	}

	if messageType != websocket.TextMessage {
		return nil, errors.New("웹소켓에서 보낸 메세지가 텍스트 형태가 아닙니다")
	}

	if err = json.Unmarshal(data, &websocketSendData); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return nil, errors.New("데이터를 역직렬화 하는데 오류가 발생했습니다")
	}

	// validate 검증
	validate := validator.New()
	if err = validate.Struct(websocketSendData); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return nil, errors.New("클라이언트 폼에 validate 검증을 하는데 오류가 발생했습니다")
	}

	return &websocketSendData, nil

}

// 컴퓨터 넘버 검증
func WebsocketUserComputerNumberService(computer_number_dto *dtos.WebsocketComputerNumberDto, writeMessage *[]byte) (int, error) {
	var (
		errorStatus int
		err         error
	)

	// 컴퓨터 넘버가 존재하는지 확인함
	if errorStatus, err = WebsocketUserComputerNumberCheckComputerNumberFunc(computer_number_dto); err != nil {
		return errorStatus, err
	}

	// 문자 보내기
	if err = WebsocketUserComputerWriteMessageFunc(writeMessage); err != nil {
		return http.StatusInternalServerError, err
	}

	return 0, nil
}

// db에서 해당 컴퓨터 넘버 찾기
func WebsocketUserComputerNumberCheckComputerNumberFunc(computer_number_dto *dtos.WebsocketComputerNumberDto) (int, error) {
	var (
		db   *gorm.DB = settings.DB
		user models.User
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	result := db.WithContext(c).Where("computer_number_1 = ?", computer_number_dto.Computer_number).First(&user)
	if result.Error != nil {
		if errors.Is(result.Error, gorm.ErrRecordNotFound) {
			return http.StatusUnauthorized, errors.New("유저의 컴퓨터 넘버를 찾을수 없음")
		} else {
			fmt.Println("시스템 오류: ", result.Error.Error())
			return http.StatusInternalServerError, errors.New("데이터베이스에서 유저의 정보를 찾는데 오류가 발생했습니다")
		}
	}
	return 0, nil
}

// 메세지 작성
func WebsocketUserComputerWriteMessageFunc(writeMessage *[]byte) error {
	var (
		message string = "연결 확인"
	)

	err := json.Unmarshal([]byte(message), writeMessage)
	if err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return errors.New("문자를 파싱하는데 오류가 발생했습니다")
	}

	return nil
}
