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

type DeleteUser struct {
	gorm.Model
	User_id          uuid.UUID `gorm:"type:uuid;unique;"`
	User_email       string    `gorm:"type:varchar(255);not null;"`
	User_name        string    `gorm:"type:varchar(255);not null;"`
	User_birthday    time.Time `gorm:"type:date;not null;"`
	User_type        string    `gorm:"type:varchar(100);not null;"`
	User_phone       *string   `gorm:"type:varchar(30);"`
	User_profile_img *string
}

func (d *DeleteUser) BeforeCreate(tx *gorm.DB) (err error) {

	// 이메일 타입 확인
	var (
		emailMatchString string = `^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$`
		isEmailAllowed   bool   = false
	)

	emailRe := regexp.MustCompile(emailMatchString)

	if isEmailAllowed = emailRe.MatchString(d.User_email); !isEmailAllowed {
		return errors.New("이메일 형식을 다시 확인해 주세요")
	}

	// 날짜 년월일로 저장
	d.User_birthday = d.User_birthday.Truncate(24 * time.Hour)

	// 유저 타입 확인
	var (
		system_user_types []string = strings.Split(os.Getenv("DATABASE_USER_TYPE"), ",")
		isUserTypeAllowed bool     = false
	)

	for _, system_user_type := range system_user_types {
		if d.User_type == system_user_type {
			isUserTypeAllowed = true
			break
		}
	}

	if !isUserTypeAllowed {
		var (
			userTypeMsg string = "유저 타입은 "
		)

		for idx, system_user_type := range system_user_types {
			userTypeMsg += system_user_type

			if idx != len(system_user_types)-1 {
				userTypeMsg += ", "
			}
		}

		userTypeMsg += " 입니다"
		return errors.New(userTypeMsg)
	}

	// 유저 프로필 타입 확인
	if d.User_profile_img != nil {
		var (
			system_profile_types   []string = strings.Split(os.Getenv("DATABASE_FILE_TYPE"), ",")
			user_profile_img_types []string = strings.Split(*d.User_profile_img, ".")
			isProfileTypeAllowed   bool     = false
		)

		for _, system_profile_type := range system_profile_types {
			if user_profile_img_types[len(user_profile_img_types)-1] == system_profile_type {
				isProfileTypeAllowed = true
				break
			}
		}

		if !isProfileTypeAllowed {
			var (
				profileTypeErrorMsg string = "파일의 타입은 "
			)

			for idx, system_profile_type := range system_profile_types {
				profileTypeErrorMsg += system_profile_type

				if idx != len(system_profile_types)-1 {
					profileTypeErrorMsg += ", "
				}
			}

			profileTypeErrorMsg += " 입니다"
			return errors.New(profileTypeErrorMsg)
		}
	}

	return nil

}

func (DeleteUser) TableName() string {
	return "BNVL_DELETE_USER_TB"
}
