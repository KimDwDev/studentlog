package models

import (
	"errors"
	"os"
	"regexp"
	"strings"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type User struct {
	gorm.Model
	User_id            uuid.UUID `gorm:"type:uuid;unique;"`
	User_email         string    `gorm:"type:varchar(255);unique;not null;"`
	User_hash          []byte    `gorm:"not null;"`
	User_name          string    `gorm:"type:varchar(255);not null;"`
	User_birthday      time.Time `gorm:"type:date;not null;"`
	User_type          string    `gorm:"type:varchar(100);not null;"`
	User_phone         *string   `gorm:"type:varchar(30);"`
	User_profile_img   *string
	User_access_token  *string    `gorm:"unique"`
	User_refersh_token *string    `gorm:"unique"`
	Computer_number_1  *uuid.UUID `gorm:"unique;type:uuid"`
	Computer_number_2  *uuid.UUID `gorm:"unique;type:uuid"`

	// 추가 조건
	Teacher Teacher `gorm:"foreignKey:User_id;references:User_id;constraint:OnUpdate:CASCADE,OnDelete:SET NULL;"`
}

func (u *User) BeforeCreate(tx *gorm.DB) (err error) {

	// 자동으로 user_id를 부여하는 함수
	u.User_id = uuid.New()

	// 이메일 검증하는 함수
	var (
		emailMatchString string = `^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$`
		isEmailAllowed   bool   = false
	)

	emailMatch := regexp.MustCompile(emailMatchString)

	isEmailAllowed = emailMatch.MatchString(u.User_email)

	if !isEmailAllowed {
		return errors.New("이메일 형식을 지키지 않았습니다")
	}

	// 날짜를 date 방식으로 바꿈
	u.User_birthday = u.User_birthday.Truncate(24 * time.Hour)

	// 유저 타입 확인
	var (
		system_user_types []string = strings.Split(os.Getenv("DATABASE_USER_TYPE"), ",")
		isUserTypeAllowed bool     = false
	)

	if len(system_user_types) == 0 {
		return errors.New("환경변수에 user type이 지정되지 않았습니다")
	}

	for _, system_user_type := range system_user_types {
		if u.User_type == system_user_type {
			isUserTypeAllowed = true
			break
		}
	}

	if !isUserTypeAllowed {
		var (
			errorMsg string = "user type으로 가능한 타입은 "
		)

		for idx, system_user_type := range system_user_types {
			errorMsg += system_user_type

			if idx != len(system_user_types)-1 {
				errorMsg += ", "
			}
		}

		errorMsg += " 입니다"

		return errors.New(errorMsg)
	}

	// 유저의 폰번호 양식 확인
	if u.User_phone != nil {
		if len(*u.User_phone) != 11 {
			return errors.New("폰번호는 11글자 입니다")
		}
	}

	// 파일의 확장자를 확인하는 함수
	if u.User_profile_img != nil {
		var (
			file_types           []string = strings.Split(os.Getenv("DATABASE_FILE_TYPE"), ",")
			user_file_name_lists []string = strings.Split(*u.User_profile_img, ".")
			isFileTypeAllowed    bool     = false
		)

		if len(file_types) == 0 {
			return errors.New("환경변수에 파일 타입을 지정하지 않았습니다")
		}

		for _, file_type := range file_types {
			if user_file_name_lists[len(user_file_name_lists)-1] == file_type {
				isFileTypeAllowed = true
				break
			}
		}

		if !isFileTypeAllowed {
			var (
				errorFileTypeMsg string = "파일의 타입은 "
			)

			for idx, file_type := range file_types {
				errorFileTypeMsg += file_type

				if idx != len(file_types)-1 {
					errorFileTypeMsg += ", "
				}
			}

			errorFileTypeMsg += " 입니다"

			return errors.New(errorFileTypeMsg)
		}
	}

	return nil
}

func (u *User) BeforeSave(tx *gorm.DB) (err error) {

	// 이메일 형식을 제대로 지키는지 확인하는 함수
	var (
		emailMatchString string = `^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$`
		isEmailAllowed   bool   = false
	)

	emailRe := regexp.MustCompile(emailMatchString)

	isEmailAllowed = emailRe.MatchString(u.User_email)

	if !isEmailAllowed {
		return errors.New("이메일 형식을 지켜주시길 바랍니다")
	}

	// 날짜를 년월일 방식으로 바꿈
	u.User_birthday = u.User_birthday.Truncate(24 * time.Hour)

	// 날짜가 현재보다 뒤에 있는지 확인하는 함수
	if time.Now().Before(u.User_birthday) {
		return errors.New("유저의 생년월일은 현재보다 나중에일수는 없습니다")
	}

	// 유저의 타입을 확인하는 함수
	var (
		system_user_types []string = strings.Split(os.Getenv("DATABASE_USER_TYPE"), ",")
		isUserTypeAllowed bool     = false
	)

	if len(system_user_types) == 0 {
		return errors.New("환경 변수에 user type을 저장하지 않았습니다")
	}

	for _, system_user_type := range system_user_types {
		if system_user_type == u.User_type {
			isUserTypeAllowed = true
			break
		}
	}

	if !isUserTypeAllowed {
		var (
			userTypeErrorMsg string = "유저 타입은 "
		)

		for idx, system_user_type := range system_user_types {
			userTypeErrorMsg += system_user_type

			if idx != len(system_user_types)-1 {
				userTypeErrorMsg += " 입니다"
			}
		}

		return errors.New(userTypeErrorMsg)
	}

	// 유저의 폰번호를 확인
	if u.User_phone != nil {
		if len(*u.User_phone) != 11 {
			return errors.New("폰 번호는 11글자 입니다")
		}
	}

	// 파일의 확장자를 체크하는 함수 필요
	if u.User_profile_img != nil {
		var (
			system_profile_img_types []string = strings.Split(os.Getenv("DATABASE_FILE_TYPE"), ",")
			isFileTypeAllowed        bool     = false
		)

		if len(system_profile_img_types) == 0 {
			return errors.New("환경 변수에 파일 타입이 저장되지 않았습니다")
		}

		var (
			user_profile_img_name_lists []string = strings.Split(*u.User_profile_img, ".")
		)

		for _, system_profile_img_type := range system_profile_img_types {
			if user_profile_img_name_lists[len(user_profile_img_name_lists)-1] == system_profile_img_type {
				isFileTypeAllowed = true
				break
			}
		}

		if !isFileTypeAllowed {
			var (
				fileTypeErrorMsg string = "파일 타입은 "
			)

			for idx, system_profile_img_type := range system_profile_img_types {
				fileTypeErrorMsg += system_profile_img_type

				if idx != len(system_profile_img_types)-1 {
					fileTypeErrorMsg += " 입니다"
				}
			}

			return errors.New(fileTypeErrorMsg)
		}
	}

	return nil
}

func (User) TableName() string {
	return "BNVL_USER_TB"
}
