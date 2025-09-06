package models

import (
	"errors"
	"os"
	"strings"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type CustomMaterial struct {
	gorm.Model
	Custom_material_id uuid.UUID `gorm:"type:uuid;unique;"`
	// 이웃키 설정
	Personalized_id uuid.UUID `gorm:"type:uuid;not null;"`
	Material_title  string    `gorm:"type:varchar(255);not null;"`
	File_path       string    `gorm:"type:varchar(255);not null;"`
	File_type       string    `gorm:"type:varchar(255);not null;"`
	Status          string    `gorm:"type:varchar(30);not null;"`
	Download_counts int       `gorm:"type:int;not null;"`
	Marterial_type  string    `gorm:"type:varchar(30);not null;"`
	Teacher_name    string    `gorm:"type:varchar(255);not null;"`
	Content_id      uuid.UUID `gorm:"type:uuid;not null;"`
	Topic_name      string    `gorm:"type:varchar(255);not null;"`
}

func (cm *CustomMaterial) BeforeCreate(tx *gorm.DB) error {

	// 기본값 설정
	if cm.Custom_material_id == uuid.Nil {
		cm.Custom_material_id = uuid.New()
	}

	// 파일의 타입값이 형식을 맞추는지 확인
	var (
		user_file_type_list []string = strings.Split(cm.File_path, ".")
	)

	if cm.File_type != user_file_type_list[len(user_file_type_list)-1] {
		return errors.New("파일 타입을 제대로 저장하지 않았습니다")
	}

	// 상태 확인
	var (
		system_statuses []string = strings.Split(os.Getenv("DATABASE_MATERIAL_STATUS"), ",")
		isStatusAllowed bool     = false
	)

	for _, system_status := range system_statuses {
		if cm.Status == system_status {
			isStatusAllowed = true
			break
		}
	}

	if !isStatusAllowed {
		var (
			statusErrorMsg string = "데이터의 상태는 "
		)

		for idx, system_status := range system_statuses {

			statusErrorMsg += system_status

			if idx != len(system_statuses)-1 {
				statusErrorMsg += ", "
			}
		}

		statusErrorMsg += " 중 하나 입니다"

		return errors.New(statusErrorMsg)
	}

	// 갯수 확인
	if cm.Download_counts < 0 {
		return errors.New("다운로드 갯수는 양수 입니다")
	}

	// 커스텀 데이터 타입 확인
	var (
		isCustomDataTypeAllowd bool     = false
		system_custom_types    []string = strings.Split(os.Getenv("DATABASE_MATERIAL_TYPE"), ",")
	)

	for _, system_custom_type := range system_custom_types {
		if cm.Marterial_type == system_custom_type {
			isCustomDataTypeAllowd = true
			break
		}
	}

	if !isCustomDataTypeAllowd {
		var (
			customDataTypeErrorMsg string   = "데이터의 커스텀 타입은 "
			system_custom_types    []string = strings.Split(os.Getenv("DATABASE_MATERIAL_TYPE"), ",")
		)

		for idx, sysystem_custom_type := range system_custom_types {
			customDataTypeErrorMsg += sysystem_custom_type

			if idx != len(sysystem_custom_type)-1 {
				customDataTypeErrorMsg += ", "
			}
		}

		customDataTypeErrorMsg += " 중 하나 입니다"
		return errors.New(customDataTypeErrorMsg)
	}

	return nil
}

func (cm *CustomMaterial) BeforeSave(tx *gorm.DB) error {

	// 파일 타입 확인
	var (
		file_type_lists []string = strings.Split(cm.File_path, ".")
	)

	if cm.File_type != file_type_lists[len(file_type_lists)-1] {
		return errors.New("파일 타입을 다시 확인해주세요")
	}

	// 상태 확인
	var (
		system_statuses []string = strings.Split(os.Getenv("DATABASE_MATERIAL_STATUS"), ",")
		isStatusAllowed bool     = false
	)

	for _, system_status := range system_statuses {

		if cm.Status == system_status {
			isStatusAllowed = true
			break
		}
	}

	if !isStatusAllowed {
		var (
			statusErrorMsg string = "상태 메세지는 "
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

	// 다운로드 횟수 확인
	if cm.Download_counts < 0 {
		return errors.New("다운로드 횟수는 양수 입니다")
	}

	// 커스텀 데이터 확인
	var (
		isCustomDataTypeAllowd   bool     = false
		system_custum_data_types []string = strings.Split(os.Getenv("DATABASE_MATERIAL_TYPE"), ",")
	)

	for _, system_custom_data_type := range system_custum_data_types {
		if cm.Marterial_type == system_custom_data_type {
			isCustomDataTypeAllowd = true
			break
		}
	}

	if !isCustomDataTypeAllowd {
		var (
			customErrorMsg string = "커스텀 데이터의 타입은 "
		)

		for idx, system_custom_data_type := range system_custum_data_types {
			customErrorMsg += system_custom_data_type

			if idx != len(system_custum_data_types)-1 {
				customErrorMsg += ", "
			}
		}

		customErrorMsg += " 입니다"
		return errors.New(customErrorMsg)
	}

	return nil
}

func (CustomMaterial) TableName() string {
	return "BNVL_CUSTOM_MATERIAL_TB"
}
