package models

import (
	"errors"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type DeletePersonalizeContent struct {
	gorm.Model
	Personalizedcontent_id uuid.UUID `gorm:"type:uuid;not null;"`
	Teacher_id             uuid.UUID `gorm:"type:uuid;not null;"`
	Class_name             string    `gorm:"type:varchar(100);not null;"`
	Class_introduce        string    `gorm:"type:varchar(500);not null;"`
	Category               string    `gorm:"type:varchar(255);not null;"`
	Subject_name           string    `gorm:"type:varchar(255);not null;"`
	Student_number         int       `gorm:"type:int;not null;"`
}

func (dp *DeletePersonalizeContent) BeforeCreate(tx *gorm.DB) (err error) {
	if dp.Student_number < 0 {
		return errors.New("학생 수는 0이상만 가능합니다")
	}

	return nil
}

func (DeletePersonalizeContent) TableName() string {
	return "BNVL_DELETE_PDCONTENT_TB"
}
