package models

import (
	"context"
	"errors"
	"fmt"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type PersonalizedContent struct {
	gorm.Model
	Personalizedcontent_id uuid.UUID `gorm:"type:uuid;unique;"`
	Teacher_id             uuid.UUID `gorm:"type:uuid;not null;uniqueIndex:idx_teacher_id_class_name;"`
	Class_name             string    `gorm:"type:varchar(200);not null;uniqueIndex:idx_teacher_id_class_name;"`
	Class_introduce        string    `gorm:"type:varchar(500);not null;"`
	Category_id            uuid.UUID `gorm:"type:uuid;not null;"`
	Category               string    `gorm:"type:varchar(255);not null;"`
	Subject_name           string    `gorm:"type:varchar(255);not null;"`
	Student_number         int       `gorm:"type:int;not null;"`
	Chapter_number         int       `gorm:"type:int;not null;"`
	Topic_number           int       `gorm:"type:int;not null;"`

	// 관계
	StntToken      []StntToken      `gorm:"foreignKey:personalizedcontent_id;references:personalizedcontent_id;constraint:OnUpdate:CASCADE;OnDelete:SET NULL;"`
	CustomMaterial []CustomMaterial `gorm:"foreignKey:personalized_id;references:personalizedcontent_id;constraint:OnUpdate:CASCADE;OnDelete:SET NULL;"`
	Notice         []Notice         `gorm:"foreignKey:personalized_id;references:personalizedcontent_id;constraint:OnUpdate:CASCADE;OnDelete:SET NULL;"`
}

func (p *PersonalizedContent) BeforeCreate(tx *gorm.DB) (err error) {

	// 기본값 설정
	p.Personalizedcontent_id = uuid.New()

	// 중복값 확인
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()
	var (
		personalizedcontent PersonalizedContent
	)
	result := tx.WithContext(c).Where("teacher_id = ? AND class_name = ?", p.Teacher_id, p.Class_name).First(&personalizedcontent)
	if result.Error != nil {
		if !errors.Is(result.Error, gorm.ErrRecordNotFound) {
			fmt.Println("시스템 오류: ", result.Error.Error())
			return errors.New("선생님 아이디와 반이름과 관련된 데이터를 찾는데 오류가 발생했습니다")
		}
	} else {
		return errors.New("반 이름은 한개의 이름만 가능합니다")
	}

	// 양수 확인
	if p.Student_number < 0 || p.Chapter_number < 1 || p.Topic_number < 1 {
		return errors.New("학생수는 0이상의 수만 가능하고 챕터와 토픽의 숫자는 양수만 가능합니다")
	}

	return nil
}

func (p *PersonalizedContent) BeforeSave(tx *gorm.DB) (err error) {

	if p.Student_number < 0 || p.Chapter_number < 1 || p.Topic_number < 1 {
		return errors.New("학생수와 챕터수 토픽수는 양수만 가능합니다")
	}
	return nil
}

func (PersonalizedContent) TableName() string {
	return "BNVL_PERSONALIZEDCONTENT_TB"
}
