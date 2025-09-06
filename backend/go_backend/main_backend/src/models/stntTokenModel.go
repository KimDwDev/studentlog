package models

import (
	"context"
	"errors"
	"fmt"
	"os"
	"strings"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type StntToken struct {
	gorm.Model
	StntToken_id           uuid.UUID  `gorm:"type:uuid;unique;"`
	Personalizedcontent_id uuid.UUID  `gorm:"type:uuid;not null;"`
	Status                 string     `gorm:"type:varchar(30);not null;"`
	Student_token          string     `gorm:"type:varchar(30);unique;not null;"`
	Student_id             *uuid.UUID `gorm:"type:uuid;"`
	Teacher_id             uuid.UUID  `gorm:"type:uuid;not null;uniqueIndex:idx_teacher_id_grade_class_number_student_number;"`
	Grade                  int        `gorm:"type:int;uniqueIndex:idx_teacher_id_grade_class_number_student_number;"`
	Class_number           int        `gorm:"type:int;uniqueIndex:idx_teacher_id_grade_class_number_student_number;"`
	Student_number         int        `gorm:"type:int;uniqueIndex:idx_teacher_id_grade_class_number_student_number;"`
}

func (s *StntToken) BeforeCreate(tx *gorm.DB) (err error) {

	// 기본값 설정
	s.StntToken_id = uuid.New()

	// 상태 확인
	var (
		isStatusAllowed         bool     = false
		system_student_statuses []string = strings.Split(os.Getenv("DATABASE_STUDENT_ACTIVE"), ",")
	)

	for _, system_student_status := range system_student_statuses {
		if s.Status == system_student_status {
			isStatusAllowed = true
			break
		}
	}

	if !isStatusAllowed {
		var (
			StatusErrorMsg string = "학생의 등록상태를 나타내는 문자는 "
		)

		for idx, system_student_status := range system_student_statuses {
			StatusErrorMsg += system_student_status

			if idx != len(system_student_statuses)-1 {
				StatusErrorMsg += ", "
			}
		}

		StatusErrorMsg += " 입니다"

		return errors.New(StatusErrorMsg)
	}

	// 양수만 가능함
	if s.Class_number < 1 || s.Grade < 1 || s.Student_number < 1 {
		return errors.New("학년 반 번호는 1이상 입니다")
	}

	return nil
}

func (s *StntToken) BeforeSave(tx *gorm.DB) (err error) {

	// 상태 확인용
	var (
		isStatusAllowed bool     = false
		system_statuses []string = strings.Split(os.Getenv("DATABASE_STUDENT_ACTIVE"), ",")
	)

	for _, system_status := range system_statuses {
		if s.Status == system_status {
			isStatusAllowed = true
			break
		}
	}

	if !isStatusAllowed {
		var (
			statusErrorMsg string = "상태 확인으로 가능한 문자는 "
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

	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 학생이 한학년에 선생님에게 한번만 가능하도록 하는 방법
	if s.Student_id != nil {
		var (
			stnttoken StntToken
		)

		result := tx.WithContext(c).Where("teacher_id = ? AND grade = ? AND student_id = ?", s.Teacher_id, s.Grade, *s.Student_id).First(&stnttoken)

		if result.Error != nil {
			if !errors.Is(result.Error, gorm.ErrRecordNotFound) {
				fmt.Println("시스템 오류: ", result.Error.Error())
				return errors.New("데이터 베이스에서 선생님 아이디 학년 번호 학생 아이디에 맞는걸 찾는데 오류가 발생했습니다")
			}
		} else {
			return errors.New("학생은 한학년의 선생님에게 한개의 번호만 부여받을 수 있습니다")
		}
	}

	// 양수만 가능하게 함
	if s.Class_number < 1 || s.Grade < 1 || s.Student_number < 1 {
		return errors.New("학년, 반, 번호는 1이상만 가능합니다")
	}

	return nil
}

func (StntToken) TableName() string {
	return "BNVL_STNTTOKEN_TB"
}
