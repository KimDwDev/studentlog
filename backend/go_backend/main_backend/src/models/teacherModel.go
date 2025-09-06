package models

import (
	"errors"
	"os"
	"strings"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type Teacher struct {
	gorm.Model
	User_id         uuid.UUID  `gorm:"type:uuid;unique;"`
	Teacher_id      uuid.UUID  `gorm:"type:uuid;unique;"`
	Teacher_level   *int       `gorm:"type:int;"`
	Teacher_subject *string    `gorm:"type:varchar(100);"`
	Status          string     `gorm:"type:varchar(30);not null;"`
	Start_date      *time.Time `gorm:"type:date;"`
	End_date        *time.Time `gorm:"type:date;"`
	Duration_day    *int       `gorm:"type:int;"`

	// 선생님키와 관계식
	PersonalizedContent []PersonalizedContent `gorm:"foreignKey:teacher_id;references:teacher_id;constraint:OnUpdate:CASCADE,OnDelete:SET NULL;"`
}

func (t *Teacher) BeforeCreate(tx *gorm.DB) (err error) {

	// 기본으로 선생님 아이디 부여
	t.Teacher_id = uuid.New()

	// 레벨이 제대로 입력이 되었는지 확인하는 로직
	if t.Teacher_level != nil {
		if *t.Teacher_level < 1 || *t.Teacher_level > 5 {
			return errors.New("선생님 레벨은 1 ~ 5 까지 가능합니다")
		}
	}

	// 선생님 담당 과목 확인
	if t.Teacher_subject != nil {
		var (
			isTeacherSubjectAllowed bool     = false
			system_teacher_subjects []string = strings.Split(os.Getenv("DATABASE_TEACHER_SUBJECT"), ",")
		)

		for _, system_teacher_subject := range system_teacher_subjects {
			if *t.Teacher_subject == system_teacher_subject {
				isTeacherSubjectAllowed = true
				break
			}
		}

		if !isTeacherSubjectAllowed {
			var (
				teacherSubjectErrorMsg string = "선생님 과목으로 저장될수 있는 방법은 "
			)

			for idx, system_teacher_subject := range system_teacher_subjects {
				teacherSubjectErrorMsg += system_teacher_subject

				if idx != len(system_teacher_subjects)-1 {
					teacherSubjectErrorMsg += ", "
				}
			}

			teacherSubjectErrorMsg += " 입니다"

			return errors.New(teacherSubjectErrorMsg)
		}
	}

	// 선생님이 서비스를 이용할 수 있는지 여부를 알 수 있는 로직
	var (
		isTeacherAcitveAllowed  bool     = false
		system_teacher_statuses []string = strings.Split(os.Getenv("DATABASE_TEACHER_ACTIVE"), ",")
	)

	for _, system_teacher_status := range system_teacher_statuses {
		if t.Status == system_teacher_status {
			isTeacherAcitveAllowed = true
			break
		}
	}

	if !isTeacherAcitveAllowed {
		var (
			teacherActiveErrorMsg string = "선생님의 상태 문자는 "
		)

		for idx, system_teacher_status := range system_teacher_statuses {
			teacherActiveErrorMsg += system_teacher_status

			if idx != len(system_teacher_statuses)-1 {
				teacherActiveErrorMsg += ", "
			}
		}

		teacherActiveErrorMsg += " 입니다"

		return errors.New(teacherActiveErrorMsg)
	}

	if t.Start_date != nil && t.Duration_day != nil && t.End_date == nil {
		// 현재시간을 넘지 못하도록 하는 로직
		if !time.Now().After(*t.Start_date) {
			return errors.New("서비스 시작 시간은 현재를 넘을 수는 없습니다")
		}

		// 사용기한은 정수만 가능
		if *t.Duration_day < 1 {
			return errors.New("사용 기한은 음수가 나올 수 없습니다")
		}

		// 마감시간은 사용기한 + 현재
		if t.End_date == nil {
			t.End_date = new(time.Time)
		}

		*t.End_date = t.Start_date.Add(time.Hour * 24 * time.Duration(*t.Duration_day))
	}

	return nil

}

// 업데이트 할때 사용되는 함수
func (t *Teacher) BeforeSave(tx *gorm.DB) (err error) {

	// 레벨 체킹 함수
	if t.Teacher_level != nil {
		if *t.Teacher_level < 1 || *t.Teacher_level > 5 {
			return errors.New("선생님 레벨은 1 ~ 5까지 가능합니다")
		}
	}

	// 선생님 담당 과목 확인
	if t.Teacher_subject != nil {
		var (
			isTeacherSubjectAllowed bool     = false
			system_teacher_subjects []string = strings.Split(os.Getenv("DATABASE_TEACHER_SUBJECT"), ",")
		)

		for _, system_teacher_subject := range system_teacher_subjects {
			if *t.Teacher_subject == system_teacher_subject {
				isTeacherSubjectAllowed = true
				break
			}
		}

		if !isTeacherSubjectAllowed {
			var (
				teacherSubjectErrorMsg string = "선생님 과목은 "
			)

			for idx, system_teacher_subject := range system_teacher_subjects {
				teacherSubjectErrorMsg += system_teacher_subject

				if idx != len(system_teacher_subjects)-1 {
					teacherSubjectErrorMsg += ", "
				}
			}

			teacherSubjectErrorMsg += " 입니다"
			return errors.New(teacherSubjectErrorMsg)
		}
	}

	// 선생님 서비스 가능 여부
	var (
		isTeacherActiveAllowed   bool     = false
		system_teacher_activates []string = strings.Split(os.Getenv("DATABASE_TEACHER_ACTIVE"), ",")
	)

	for _, system_teacher_activate := range system_teacher_activates {
		if t.Status == system_teacher_activate {
			isTeacherActiveAllowed = true
			break
		}
	}

	if !isTeacherActiveAllowed {
		var (
			teacherStatusErrorMsg string = "선생님 상태로 가능한 상태는 "
		)

		for idx, system_teacher_activate := range system_teacher_activates {
			teacherStatusErrorMsg += system_teacher_activate

			if idx != len(system_teacher_activates)-1 {
				teacherStatusErrorMsg += ", "
			}
		}

		teacherStatusErrorMsg += " 입니다"

		return errors.New(teacherStatusErrorMsg)
	}

	if t.Start_date != nil && t.Duration_day != nil && t.End_date == nil {

		// 시작 시간이 현재보다 앞서있는가?
		if !time.Now().After(*t.Start_date) {
			return errors.New("시작 시간은 현재보다 앞설수는 없습니다")
		}

		// 사용기한이 양수 맞는가?
		if *t.Duration_day < 1 {
			return errors.New("사용기한은 양수만 가능합니다")
		}

		// 끝나는 시간은 제작해주기

		// 마감시간은 사용기한 + 현재
		if t.End_date == nil {
			t.End_date = new(time.Time)
		}

		*t.End_date = t.Start_date.Add(time.Duration(*t.Duration_day) * time.Hour * 24)
	}

	return nil
}

func (Teacher) TableName() string {
	return "BNVL_TEACHER_TB"
}
