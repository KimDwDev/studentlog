package models

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"strings"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type Notice struct {
	gorm.Model
	Notice_id uuid.UUID `gorm:"type:uuid;not null;unique;"`
	// fk와 references 설정
	Personalized_id uuid.UUID `gorm:"type:uuid;not null;"`
	Notice_title    string    `gorm:"type:varchar(255);not null;"`
	Notice_comment  string    `gorm:"type:varchar(5000);not null;"`
	File_path       *[]byte
	View_count      int    `gorm:"type:int;not null;"`
	Author          string `gorm:"type:varchar(100);not null;"`
	Status          string `gorm:"type:varchar(30);not null;"`
}

func (n *Notice) BeforeCreate(tx *gorm.DB) (err error) {

	// 데이터 확인 (중복성, 데이터 타입 확인)
	if n.File_path != nil {
		var (
			file_path_json []string
		)

		if err = json.Unmarshal(*n.File_path, &file_path_json); err != nil {
			fmt.Println("시스템 오류: ", err.Error())
			return errors.New("파일을 역직렬화 하는데 오류가 발생했습니다")
		}

		var (
			seem = make(map[string]bool)
		)

		for _, file_path := range file_path_json {
			if seem[file_path] {
				return errors.New("이미 존재하는 파일입니다")
			}
			seem[file_path] = true
		}
	}

	// 양수 확인
	if n.View_count < 0 {
		return errors.New("조회수는 양수만 가능합니다")
	}

	// 게시여부 확인
	var (
		isStatusAllowed bool     = false
		system_statuses []string = strings.Split(os.Getenv("DATABASE_NOTICE_STATUS"), ",")
	)

	for _, system_staus := range system_statuses {
		if n.Status == system_staus {
			isStatusAllowed = true
			break
		}
	}

	if !isStatusAllowed {
		var (
			statusErrorMsg string = "게시판의 상태열은 "
		)

		for idx, system_status := range system_statuses {
			statusErrorMsg += system_status
			if idx != len(system_statuses)-1 {
				statusErrorMsg += ", "
			}
		}

		statusErrorMsg += " 입니다"

		return errors.New(statusErrorMsg)
	}

	return nil
}

func (n *Notice) BeforeSave(tx *gorm.DB) (err error) {

	// 파일의 중복성 확인
	if n.File_path != nil {

		var (
			file_path_json []string
		)

		if err = json.Unmarshal(*n.File_path, &file_path_json); err != nil {
			return errors.New("파일 주소를 역직렬화 하는데 오류가 발생했습니다")
		}

		seem := make(map[string]bool)

		for _, file_path := range file_path_json {
			if seem[file_path] {
				return errors.New("동일한 파일은 저장할 수 없습니다")
			}
			seem[file_path] = true
		}
	}

	// 조회수 양수성 확인
	if n.View_count < 0 {
		return errors.New("조회수는 양수 입니다")
	}

	// 상태여부에 따른 게시 여부 확인
	var (
		system_statuses []string = strings.Split(os.Getenv("DATABASE_NOTICE_STATUS"), ",")
		isStatusAllowed bool     = false
	)

	for _, system_status := range system_statuses {
		if n.Status == system_status {
			isStatusAllowed = true
			break
		}
	}

	if !isStatusAllowed {
		var (
			statusErrorMsg string = "status로 가능한 문자는 "
		)

		for idx, system_status := range system_statuses {
			statusErrorMsg += system_status

			if idx != len(system_statuses)-1 {
				statusErrorMsg += ", "
			}
		}

		statusErrorMsg += " 입니다"
		return errors.New(statusErrorMsg)
	}

	return nil

}

func (Notice) TableName() string {
	return "BNVL_NOTICE_TB"
}
