package models

import (
	"errors"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type DeleteStntToken struct {
	gorm.Model
	Stnttoken_id           uuid.UUID `gorm:"type:uuid;not null;"`
	Personalizedcontent_id uuid.UUID `gorm:"type:uuid;not null;"`
	Teacher_id             uuid.UUID `gorm:"type:uuid;not null;"`
	Grade                  int       `gorm:"type:int;not null;"`
	Class_number           int       `gorm:"type:int;not null;"`
	Student_number         int       `gorm:"type:int;not null;"`
}

func (ds *DeleteStntToken) BeforeCreate(tx *gorm.DB) (err error) {

	// 양수확인
	if ds.Grade < 1 || ds.Class_number < 1 || ds.Student_number < 1 {
		return errors.New("학년 반 번호는 1이상이어야 합니다")
	}

	return nil
}

func (DeleteStntToken) TableName() string {
	return "BNVL_DELETE_STNTTOKEN_TB"
}
