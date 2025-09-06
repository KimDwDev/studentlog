package models

import (
	"github.com/google/uuid"
	"gorm.io/gorm"
)

type DeleteNotice struct {
	gorm.Model
	Notice_id       uuid.UUID `gorm:"type:uuid;not null;"`
	Personalized_id uuid.UUID `gorm:"type:uuid;not null;"`
	Notice_title    string    `gorm:"type:varchar(255);not null;"`
	Notice_comment  string    `gorm:"type:varchar(2000);not null;"`
	File_path       *[]byte
	Author          string `gorm:"type:varchar(100);not null;"`
}

func (DeleteNotice) TableName() string {
	return "BNVL_DELETE_NOTICE_TB"
}
