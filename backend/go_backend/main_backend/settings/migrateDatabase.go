package settings

import (
	"fmt"

	"github.com/kimdwan/bnv_lite/src/models"
)

func MigrateDatabase() {
	err := DB.AutoMigrate(&models.User{}, &models.DeleteUser{}, &models.Teacher{}, &models.Coupon{}, &models.PersonalizedContent{}, &models.DeletePersonalizeContent{}, &models.StntToken{}, &models.DeleteStntToken{}, &models.CustomMaterial{}, &models.DeleteCustomMaterial{}, &models.Notice{}, &models.DeleteNotice{})
	if err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		panic("데이터 베이스를 마이그레이션 하는데 오류가 발생했습니다")
	}
}
