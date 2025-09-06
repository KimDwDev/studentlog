package models

import (
	"errors"
	"os"
	"strings"
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type Coupon struct {
	gorm.Model
	Coupon_id    uuid.UUID  `gorm:"type:uuid;unique;"`
	Coupon_code  string     `gorm:"type:varchar(500);not null;"`
	Status       string     `gorm:"type:varchar(30);not null;"`
	Start_date   *time.Time `gorm:"type:date;"`
	End_date     *time.Time `gorm:"type:date;"`
	Duration_day int        `gorm:"type:int;not null;"`
	Description  string     `gorm:"type:varchar(500);not null;"`
}

func (c *Coupon) BeforeSave(tx *gorm.DB) (err error) {

	// 쿠폰 아이디 제공
	c.Coupon_id = uuid.New()

	// 상태가 제대로 작성됬는지 확인
	var (
		isCouponStatusAllowed  bool     = false
		system_coupon_statuses []string = strings.Split(os.Getenv("DATABASE_COUPON_ACTIVE"), ",")
	)

	for _, system_coupon_status := range system_coupon_statuses {
		if c.Status == system_coupon_status {
			isCouponStatusAllowed = true
			break
		}
	}

	if !isCouponStatusAllowed {
		var (
			couponStatusErrorMsg string = "쿠폰의 상태는 "
		)

		for idx, system_coupon_status := range system_coupon_statuses {
			couponStatusErrorMsg += system_coupon_status

			if idx != len(system_coupon_statuses)-1 {
				couponStatusErrorMsg += ", "
			}
		}

		couponStatusErrorMsg += " 입니다"
		return errors.New(couponStatusErrorMsg)
	}

	if c.Start_date != nil && c.End_date == nil {

		// 사용기한이 제대로 되는지 확인하자
		if c.Duration_day < 1 {
			return errors.New("사용 기한은 양수만 가능합니다")
		}

		// 시작 시간이 현재 보다 앞서면 안된다
		if !time.Now().After(*c.Start_date) {
			return errors.New("쿠폰의 시작시간이 현재 보다 앞설수는 없습니다")
		}

		// 끝나는 시간은 만들어 주자
		if c.End_date == nil {
			c.End_date = new(time.Time)
		}

		*c.End_date = c.Start_date.Add(time.Duration(c.Duration_day) * time.Hour * 24)
	}

	return nil

}

func (Coupon) TableName() string {
	return "BNVL_COUPON_TB"
}
