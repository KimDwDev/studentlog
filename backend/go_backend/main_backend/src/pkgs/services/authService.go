package services

import (
	"context"
	"database/sql"
	"encoding/base64"
	"encoding/json"
	"errors"
	"fmt"
	"math/rand"
	"mime/multipart"
	"net/http"
	"os"
	"path"
	"path/filepath"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"

	_ "github.com/lib/pq"
	"golang.org/x/crypto/bcrypt"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/google/uuid"
	"github.com/kimdwan/bnv_lite/settings"
	"github.com/kimdwan/bnv_lite/src/dtos"
	"github.com/kimdwan/bnv_lite/src/models"
	"gorm.io/gorm"
)

// payload를 파싱하는 함수
func AuthParsePayloadService(ctx *gin.Context) (*dtos.Payload, error) {
	var (
		payload_byte string = ctx.GetString("payload_byte")
		payload      dtos.Payload
		err          error
	)

	if err = json.Unmarshal([]byte(payload_byte), &payload); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return &payload, errors.New("payload를 파싱하는데 오류가 발생했습니다")
	}

	return &payload, nil

}

// 클라이언트에서 보낸 폼을 파싱하는 함수
func AuthParseBodyService[T dtos.CouponCodeDto | dtos.AuthClassNameDto | dtos.AuthClassIdDto | dtos.AuthCreateClassRoomDto | dtos.AuthPhoneDto | dtos.AuthModifyPasswordDto | dtos.NoticeListDto | dtos.NoticeIdDto | dtos.ClassIdVerMaterialIdDto | dtos.MaterialIdDto | dtos.MaterialShareDto](ctx *gin.Context) (*T, error) {
	var (
		body T
		err  error
	)

	if err = ctx.ShouldBindBodyWithJSON(&body); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return nil, errors.New("(json) 클라이언트 폼을 읽는데 오류가 발생했습니다")
	}

	validate := validator.New()
	if err = validate.Struct(body); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return nil, errors.New("(validate) 클라이언트 폼을 읽는데 오류가 발생했습니다")
	}

	return &body, nil
}

func AuthLogoutService(payload *dtos.Payload) (int, error) {

	var (
		db   *gorm.DB = settings.DB
		user models.User
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 유저 정보를 찾는다
	result := db.WithContext(c).Where("user_id = ?", payload.User_id).First(&user)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스에서 유저 아이디에 맞는 데이터를 찾는데 오류가 발생했습니다")
	}

	// 유저에서 jwt token을 삭제한다.
	user.User_access_token = nil
	user.User_refersh_token = nil
	user.Computer_number_1 = nil

	if result = db.WithContext(c).Save(&user); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("user 테이블에서 인증 관련 데이터를 삭제후 추가하는데 오류가 발생했습니다")
	}

	return 0, nil

}

// 유저 이름 가져오기
func AuthGetUserNameService(payload *dtos.Payload, user_name *string) (int, error) {
	var (
		db  *gorm.DB = settings.DB
		err error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	if err = AuthGetUserNameFindDbAndSaveFunc(c, db, payload, user_name); err != nil {
		return http.StatusInternalServerError, errors.New("데이터 에서 유저이름을 찾는데 오류가 발생했습니다")
	}

	return 0, nil
}

func AuthGetUserNameFindDbAndSaveFunc(c context.Context, db *gorm.DB, payload *dtos.Payload, user_name *string) error {
	var (
		user models.User
	)

	result := db.WithContext(c).Where("user_id = ?", payload.User_id).First(&user)

	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("user_id에 해당하는 유저 정보를 찾는데 오류가 발생했습니다")
	}

	*user_name = user.User_name

	return nil
}

// 유저 프로필 가져오기
func AuthGetUserProfileService(payload *dtos.Payload, picture_dto *dtos.PictureDto) (int, error) {

	var (
		db           *gorm.DB = settings.DB
		profile_name string
		err          error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 프로필 주소 가져오기
	if err = AuthGetUserProfileFindDbFunc(c, db, payload, &profile_name); err != nil {
		return http.StatusInternalServerError, err
	}

	// 존재하는지 확인해보기
	if profile_name == "" {
		return 0, nil
	}

	// 프로필 데이터 보내기
	if err = AuthGetUserProfileDataFunc(payload, &profile_name, picture_dto); err != nil {
		return http.StatusInternalServerError, err
	}

	return 0, nil
}

func AuthGetUserProfileFindDbFunc(c context.Context, db *gorm.DB, payload *dtos.Payload, profile_name *string) error {

	var (
		user models.User
	)

	result := db.WithContext(c).Where("user_id = ?", payload.User_id).First(&user)

	if result.Error != nil {
		fmt.Println("시스템 오류 ", result.Error.Error())
		return errors.New("데이터 베이스에서 유저의 정보를 찾는데 오류가 발생했습니다")
	}

	if user.User_profile_img != nil {
		*profile_name = *user.User_profile_img
	}

	return nil
}

func AuthGetUserProfileDataFunc(payload *dtos.Payload, profile_name *string, picture_dto *dtos.PictureDto) error {

	var (
		file_server    string = os.Getenv("FILE_SERVER_NAME")
		profile_server string = os.Getenv("FILE_SERVER_USER_PROFILE_NAME")
	)

	// 서버이름 + 유저아이디 + 파일 이름
	profile_server_name := filepath.Join(file_server, profile_server, payload.User_id.String(), *profile_name)

	// 파일 변경
	files, err := os.ReadFile(profile_server_name)
	if err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return errors.New("파일을 여는데 오류가 발생했습니다")
	}

	// 파일 파싱
	picture_dto.Picture_base64 = base64.StdEncoding.EncodeToString(files)

	// 파일의 타입을 읽음
	var (
		picture_names []string = strings.Split(picture_dto.Picture_base64, ".")
	)
	picture_dto.Picture_type = picture_names[len(picture_names)-1]

	return nil
}

// coupon 번호 확인
func AuthCheckCouponService(payload *dtos.Payload, coupon_code_dto *dtos.CouponCodeDto) (int, error) {

	var (
		db          *gorm.DB = settings.DB
		user        models.User
		teacher     models.Teacher
		errorStatus int
		err         error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 데이터 가져오고 선생님 확인하는 로직
	if errorStatus, err = AuthCheckCouponCheckTeacherAndGetUserDatabaseFunc(c, db, payload, &user); err != nil {
		return errorStatus, err
	}

	// 선생님 데이터 가져오고 활성화 여부 확인하는 로직
	if errorStatus, err = AuthCheckCouponCheckTeacherStatusFunc(c, db, &user, &teacher); err != nil {
		return errorStatus, err
	}

	// 쿠폰의 정보를 확인하고 선생님 권한 부여
	if errorStatus, err = AuthCheckCouponCheckCouponAndSaveCouponFunc(c, db, coupon_code_dto, &teacher); err != nil {
		return errorStatus, err
	}

	return 0, nil
}

// 유저가 선생님 인지 확인하고 데이터 베이스에서 받아오는 함수
func AuthCheckCouponCheckTeacherAndGetUserDatabaseFunc(c context.Context, db *gorm.DB, payload *dtos.Payload, user *models.User) (int, error) {

	// 선생님 체크
	if payload.Sub.User_type != "TEACHER" {
		return http.StatusFailedDependency, errors.New("선생님만 이용 가능한 서비스 입니다")
	}

	// 데이터 베이스에서 유저 정보 가져오는 서비스
	result := db.WithContext(c).Where("user_id = ?", payload.User_id).First(user)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스에서 user id에 해당하는 데이터를 찾는데 오류가 발생했습니다")
	}

	return 0, nil

}

// 유저가 사용 상태인지 확인하는 로직
func AuthCheckCouponCheckTeacherStatusFunc(c context.Context, db *gorm.DB, user *models.User, teacher *models.Teacher) (int, error) {

	//  데이터 찾기
	result := db.WithContext(c).Where("user_id = ?", user.User_id).First(&teacher)

	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스에서 유저아이디에 해당하는 선생님 데이터베이스를 찾는데 오류가 발생했습니다")
	}

	// 활동 여부
	var (
		teacher_status string = strings.Split(os.Getenv("DATABASE_TEACHER_ACTIVE"), ",")[0]
	)

	if teacher.Status == teacher_status {
		return http.StatusNotAcceptable, errors.New("이미 활성화되어 있는 유저 입니다")
	}

	return 0, nil
}

// coupon의 번호 확인 후 문제 없으면 등록해 주는 로직
func AuthCheckCouponCheckCouponAndSaveCouponFunc(c context.Context, db *gorm.DB, coupon_dto *dtos.CouponCodeDto, teacher *models.Teacher) (int, error) {

	var (
		coupon models.Coupon
	)

	// 쿠폰 번호에 맞는 데이터 찾기
	result := db.WithContext(c).Where("coupon_code = ?", coupon_dto.Coupon_code).First(&coupon)
	if result.Error != nil {
		if errors.Is(result.Error, gorm.ErrRecordNotFound) {
			return http.StatusNotFound, errors.New("쿠폰 번호를 찾을수 없습니다")
		} else {
			fmt.Println("시스템 오류: ", result.Error.Error())
			return http.StatusInternalServerError, errors.New("데이터 베이스에서 쿠폰 번호를 찾는데 오류가 발생했습니다")
		}
	}

	// 쿠폰이 사용이 된 것인지 확인하고 만료 됬으면 상태 또한 만료로 바꿈
	var (
		coupon_statuses []string  = strings.Split(os.Getenv("DATABASE_COUPON_ACTIVE"), ",")
		now_date        time.Time = time.Now()
	)

	if coupon.Status != coupon_statuses[0] {
		if !now_date.After(*coupon.End_date) {
			coupon.Status = coupon_statuses[1]
			if result = db.WithContext(c).Save(&coupon); result.Error != nil {
				fmt.Println("시스템 오류: ", result.Error.Error())
				return http.StatusInternalServerError, errors.New("쿠폰 정보를 업로드 하느데 오류가 발생했습니다")
			}
		}
		return http.StatusNotExtended, errors.New("이미 사용된 쿠폰 번호 입니다")
	}

	// 쿠폰은 이제 사용됨으로 바뀜
	coupon.Status = coupon_statuses[2]
	coupon.Start_date = &now_date

	if result = db.WithContext(c).Save(&coupon); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("쿠폰의 정보를 업로드 하는데 오류가 발생했습니다")
	}

	// 선생님에 권한을 부여함
	var (
		teacher_statuses []string = strings.Split(os.Getenv("DATABASE_TEACHER_ACTIVE"), ",")
	)
	teacher.Status = teacher_statuses[0]
	teacher.Duration_day = &coupon.Duration_day
	teacher.Start_date = &now_date

	if result = db.WithContext(c).Save(&teacher); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("선생님의 데이터를 업로드 하는데 오류가 발생했습니다")
	}

	return 0, nil

}

// 선생님이 검색한 수업 이름을 찾아주는 서비스
func AuthFindClassroomService(teacher_id string, classname_dto *dtos.AuthClassNameDto, classIntroduceDtos *[]dtos.AuthClassIntroduceDto) (int, error) {

	var (
		db        *gorm.DB = settings.DB
		pcontents []models.PersonalizedContent
		err       error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 데이터 베이스에서 정보 가져오기
	if err = AuthFindClassroomFindDataFunc(c, db, teacher_id, classname_dto, &pcontents); err != nil {
		return http.StatusInternalServerError, err
	}

	// 갯수가 0개면 그냥 보내기
	if len(pcontents) == 0 {
		return 0, nil
	}

	// 데이터 생성
	AuthFindClassroomMakeDtoFunc(&pcontents, classIntroduceDtos)

	return 0, nil
}

// 데이터 찾기
func AuthFindClassroomFindDataFunc(c context.Context, db *gorm.DB, teacher_id string, classname_dto *dtos.AuthClassNameDto, pcontents *[]models.PersonalizedContent) error {

	result := db.WithContext(c).Where("teacher_id = ? AND class_name LIKE ?", teacher_id, "%"+classname_dto.Class_name+"%").Find(pcontents)

	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("데이터베이스에서 조건에 맞는 데이터를 찾는데 오류가 발생했습니다")
	}

	return nil
}

// 전달할 데이터 파싱하기
func AuthFindClassroomMakeDtoFunc(pccontents *[]models.PersonalizedContent, classIntroduceDtos *[]dtos.AuthClassIntroduceDto) {
	var (
		wg                   sync.WaitGroup
		classroom_intro_chan chan dtos.AuthClassIntroduceDto = make(chan dtos.AuthClassIntroduceDto, len(*pccontents))
	)

	wg.Add(1)
	go AuthFindClassroomMakeChanDtoFunc(&wg, pccontents, classroom_intro_chan)
	wg.Wait()

	close(classroom_intro_chan)

	for classroom_intro := range classroom_intro_chan {
		*classIntroduceDtos = append(*classIntroduceDtos, classroom_intro)
	}

}

func AuthFindClassroomMakeChanDtoFunc(wg *sync.WaitGroup, pccontents *[]models.PersonalizedContent, classroom_intro_chan chan dtos.AuthClassIntroduceDto) {
	defer wg.Done()

	for _, pccontent := range *pccontents {
		var (
			classroom_intro dtos.AuthClassIntroduceDto
		)

		classroom_intro.Class_id = pccontent.Personalizedcontent_id
		classroom_intro.Class_name = pccontent.Class_name
		classroom_intro.Class_introduce = pccontent.Class_introduce
		classroom_intro.Category = pccontent.Category
		classroom_intro.Subject_name = pccontent.Subject_name
		classroom_intro.Chapter_number = pccontent.Chapter_number
		classroom_intro.Topic_number = pccontent.Topic_number
		classroom_intro.Student_number = pccontent.Student_number

		classroom_intro_chan <- classroom_intro
	}

}

func AuthFindClassroomsService(teacher_id string, classroom_intro_dtos *[]dtos.AuthClassIntroduceDto) (int, error) {

	var (
		db         *gorm.DB = settings.DB
		pccontents []models.PersonalizedContent
		err        error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 데이터 찾기
	if err = AuthFindClassroomsFindDataFunc(c, db, teacher_id, &pccontents); err != nil {
		return http.StatusInternalServerError, err
	}

	// 갯수 확인후 없으면 그냥 보내기
	if len(pccontents) == 0 {
		return 0, nil
	}

	// 데이터 만들고 받아오기
	AuthFindClassroomsMakeDtoFunc(&pccontents, classroom_intro_dtos)

	return 0, nil
}

func AuthFindClassroomsFindDataFunc(c context.Context, db *gorm.DB, teacher_id string, pccontents *[]models.PersonalizedContent) error {

	result := db.WithContext(c).Where("teacher_id = ?", teacher_id).Find(pccontents)

	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("데이터 베이스에서 선생님 아이디에 해당하는 데이터를 찾는데 오류가 발생했습니다")
	}

	return nil
}

func AuthFindClassroomsMakeDtoFunc(pccontents *[]models.PersonalizedContent, classroom_intro_dtos *[]dtos.AuthClassIntroduceDto) {

	var (
		wg                   sync.WaitGroup
		classroom_intro_chan chan dtos.AuthClassIntroduceDto = make(chan dtos.AuthClassIntroduceDto, len(*pccontents))
	)

	wg.Add(1)
	go AuthFindClassroomsMakeChanDtoFunc(&wg, pccontents, classroom_intro_chan)
	wg.Wait()

	close(classroom_intro_chan)

	for classroom_intro := range classroom_intro_chan {
		*classroom_intro_dtos = append(*classroom_intro_dtos, classroom_intro)
	}

}

func AuthFindClassroomsMakeChanDtoFunc(wg *sync.WaitGroup, pccontents *[]models.PersonalizedContent, classroom_intro_chan chan dtos.AuthClassIntroduceDto) {

	defer wg.Done()

	for _, pccontent := range *pccontents {
		var (
			classroom_intro dtos.AuthClassIntroduceDto
		)

		classroom_intro.Class_id = pccontent.Personalizedcontent_id
		classroom_intro.Class_name = pccontent.Class_name
		classroom_intro.Class_introduce = pccontent.Class_introduce
		classroom_intro.Category = pccontent.Category
		classroom_intro.Subject_name = pccontent.Subject_name
		classroom_intro.Chapter_number = pccontent.Chapter_number
		classroom_intro.Topic_number = pccontent.Topic_number
		classroom_intro.Student_number = pccontent.Student_number

		classroom_intro_chan <- classroom_intro
	}
}

// 클라이언트에서 보낸 수업 아이디를 삭제한다
func AuthDeleteClassroomService(classroom_id *dtos.AuthClassIdDto) (int, error) {

	var (
		db          *gorm.DB = settings.DB
		errorStatus int
		err         error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 학생 테이블 부터 삭제 테이블 만들고 삭제
	if errorStatus, err = AuthDeleteClassroomRemovestnttokenDataFunc(c, db, classroom_id); err != nil {
		return errorStatus, err
	}

	// 파일 테이블 삭제 테이블에 추가 후 완전 삭제
	if errorStatus, err = AuthDeleteClassroomRemoveFileDataFunc(c, db, classroom_id); err != nil {
		return errorStatus, err
	}

	// 게시판 테이블 삭제 테이블에 추가 후 완전 삭제
	if errorStatus, err = AuthDeleteClassroomRemoveNoticeFunc(c, db, classroom_id); err != nil {
		return errorStatus, err
	}

	// 삭제 테이블에 추가하고 데이터 삭제
	if errorStatus, err = AuthDeleteClassroomRemoveDataFunc(c, db, classroom_id); err != nil {
		return errorStatus, err
	}

	return 0, nil
}

// 우선 학생 데이터를 먼저 저장하고 삭제해야 한다
func AuthDeleteClassroomRemovestnttokenDataFunc(c context.Context, db *gorm.DB, classroom_id *dtos.AuthClassIdDto) (int, error) {
	var (
		stnttoken_datas []models.StntToken
	)

	// 해당 데이터 찾기
	result := db.WithContext(c).Where("Personalizedcontent_id = ?", classroom_id.Class_id).Find(&stnttoken_datas)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스에서 class_id 에 해당하는 데이터를 찾는데 오류가 발생했습니다")
	}

	if len(stnttoken_datas) == 0 {
		return http.StatusBadRequest, errors.New("클라이언트에서 보낸 class_id는 잘못되었습니다")
	}

	// delete_table에 옮기기
	delete_stnttoken_datas := make([]models.DeleteStntToken, len(stnttoken_datas))

	// 여러 개의 고루틴을 사용해 데이터를 처리
	var wg sync.WaitGroup
	for i, stnttoken_data := range stnttoken_datas {
		wg.Add(1)
		go func(i int, stnttoken_data models.StntToken) {
			defer wg.Done()
			delete_stnttoken_datas[i] = models.DeleteStntToken{
				Stnttoken_id:           stnttoken_data.StntToken_id,
				Personalizedcontent_id: stnttoken_data.Personalizedcontent_id,
				Teacher_id:             stnttoken_data.Teacher_id,
				Grade:                  stnttoken_data.Grade,
				Class_number:           stnttoken_data.Class_number,
				Student_number:         stnttoken_data.Student_number,
			}
		}(i, stnttoken_data)
	}
	wg.Wait()

	// 데이터를 한 번에 DB에 저장
	if result = db.WithContext(c).Create(&delete_stnttoken_datas); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스에 삭제 테이블을 생성하는데 오류가 발생했습니다")
	}

	// 데이터 삭제하기
	if result = db.WithContext(c).Unscoped().Delete(&stnttoken_datas); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스를 삭제하는데 오류가 발생했습니다")
	}

	return 0, nil
}

// 파일 데이터 삭제
func AuthDeleteClassroomRemoveFileDataFunc(c context.Context, db *gorm.DB, classroom_id *dtos.AuthClassIdDto) (int, error) {

	var (
		file_datas []models.CustomMaterial
	)

	// 데이터 찾기
	result := db.WithContext(c).Where("personalized_id = ?", classroom_id.Class_id).Find(&file_datas)

	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스에서 파일 데이터를 찾는데 오류가 발생했습니다")
	}

	if len(file_datas) == 0 {
		return 0, nil
	}

	// 추가
	var (
		delete_file_datas []models.DeleteCustomMaterial
		mutex             sync.Mutex
		wg                sync.WaitGroup
	)

	wg.Add(1)
	go AuthDeleteClassroomRemoveFileDataSendDeleteModelFunc(&wg, &mutex, file_datas, &delete_file_datas)
	wg.Wait()

	if result = db.WithContext(c).Create(&delete_file_datas); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("삭제 데이터 베이스를 추가하는데 오류가 발생했습니다")
	}

	// 완전 삭제
	if result = db.WithContext(c).Unscoped().Delete(&file_datas); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스를 완전히 삭제하는데 오류가 발생했습니다")
	}

	return 0, nil
}

func AuthDeleteClassroomRemoveFileDataSendDeleteModelFunc(wg *sync.WaitGroup, mutex *sync.Mutex, file_datas []models.CustomMaterial, delete_file_datas *[]models.DeleteCustomMaterial) {

	defer wg.Done()

	for _, file_data := range file_datas {
		var (
			delete_file_data models.DeleteCustomMaterial
		)
		mutex.Lock()

		delete_file_data.Custom_material_id = file_data.Custom_material_id
		delete_file_data.Personalized_id = file_data.Personalized_id
		delete_file_data.File_path = file_data.File_path
		delete_file_data.File_type = file_data.File_type
		delete_file_data.Download_counts = file_data.Download_counts
		delete_file_data.Material_type = file_data.Marterial_type

		*delete_file_datas = append(*delete_file_datas, delete_file_data)

		mutex.Unlock()
	}

}

// 게시판 데이터 추가 후 완전 삭제
func AuthDeleteClassroomRemoveNoticeFunc(c context.Context, db *gorm.DB, classroom_id *dtos.AuthClassIdDto) (int, error) {

	var (
		notices []models.Notice
	)

	result := db.WithContext(c).Where("personalized_id = ?", classroom_id.Class_id).Find(&notices)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스에서 게시판 데이터를 찾는데 오류가 발생했습니다")
	}

	if len(notices) == 0 {
		return 0, nil
	}

	// 삭제 테이블에 저장

	var (
		delete_notices []models.DeleteNotice
		wg             sync.WaitGroup
		mutex          sync.Mutex
	)

	wg.Add(1)
	go AuthDeleteClassroomRemoveNoticeSendDeleteFunc(&wg, &mutex, notices, &delete_notices)
	wg.Wait()

	if result = db.WithContext(c).Create(&delete_notices); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("삭제 테이블에 저장하는데 오류가 발생했습니다")
	}

	// 완전 삭제
	if result = db.WithContext(c).Unscoped().Delete(&delete_notices); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("완전히 삭제하는데 오류가 발생했습니다")
	}

	return 0, nil
}

func AuthDeleteClassroomRemoveNoticeSendDeleteFunc(wg *sync.WaitGroup, mutex *sync.Mutex, notices []models.Notice, delete_notices *[]models.DeleteNotice) {

	wg.Done()

	for _, notice := range notices {
		var (
			delete_notice models.DeleteNotice
		)

		mutex.Lock()
		delete_notice.Notice_id = notice.Notice_id
		delete_notice.Personalized_id = notice.Personalized_id
		delete_notice.Notice_title = notice.Notice_title
		delete_notice.Notice_comment = notice.Notice_comment
		delete_notice.Author = notice.Author

		if notice.File_path != nil {
			delete_notice.File_path = notice.File_path
		}

		*delete_notices = append(*delete_notices, delete_notice)
		mutex.Unlock()
	}

}

// 삭제하면서 데이터는 delete db에 옮겨야 한다
func AuthDeleteClassroomRemoveDataFunc(c context.Context, db *gorm.DB, classroom_id *dtos.AuthClassIdDto) (int, error) {

	var (
		pccontent models.PersonalizedContent
	)

	// 데이터 찾기
	result := db.WithContext(c).Where("personalizedcontent_id = ?", classroom_id.Class_id).First(&pccontent)

	if result.Error != nil {
		if errors.Is(result.Error, gorm.ErrRecordNotFound) {
			return http.StatusBadRequest, errors.New("해당 classid에 해당하는 테이블은 찾을수없습니다 class id를 다시 확인하세요")
		} else {
			fmt.Println("시스템 오류: ", result.Error.Error())
			return http.StatusInternalServerError, errors.New("데이터 베이스에서 class id에 해당하는 데이터를 찾는데 오류가 발생했습니다")
		}
	}

	// 삭제 테이블 추가
	var (
		delete_pccontent models.DeletePersonalizeContent
	)

	delete_pccontent.Personalizedcontent_id = pccontent.Personalizedcontent_id
	delete_pccontent.Teacher_id = pccontent.Teacher_id
	delete_pccontent.Class_name = pccontent.Class_name
	delete_pccontent.Class_introduce = pccontent.Class_introduce
	delete_pccontent.Category = pccontent.Category
	delete_pccontent.Student_number = pccontent.Student_number
	delete_pccontent.Subject_name = pccontent.Subject_name

	if result = db.WithContext(c).Create(&delete_pccontent); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("삭제 테이블에 데이터를 추가하는데 오류가 발생했습니다")
	}

	// 테이블 삭제
	if result = db.WithContext(c).Unscoped().Delete(&pccontent); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터를 삭제하는데 오류가 발생했습니다")
	}

	return 0, nil
}

// 반 생성
func AuthCreateClassroomService(teacher_id string, createclassroom_dto *dtos.AuthCreateClassRoomDto) (int, error) {

	var (
		db                                       *gorm.DB = settings.DB
		pccontent_id                             uuid.UUID
		teacher_uuid_data                        uuid.UUID
		createlcassroomchapterandtopicnumber_dto dtos.AuthCreateClassRoomChapterAndTopicNumberDto
		file_data_dtos                           []dtos.AuthCreateClassRoomFileDto
		errorStatus                              int
		err                                      error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 해당 과제와 카테고리가 존재하는지 확인하고 챕터와 토픽의 갯수를 정해주는 로직
	if errorStatus, err = AuthCreateClassroomCheckContentsFunc(createclassroom_dto, &createlcassroomchapterandtopicnumber_dto); err != nil {
		return errorStatus, err
	}

	// 학년, 반이 존재하는지 확인하는 로직
	if errorStatus, err = AuthCreateClassroomCheckMergeFunc(c, db, createclassroom_dto, &teacher_id); err != nil {
		return errorStatus, err
	}

	// 카테고리에 저장된 원본 데이터 파일을 확인
	if errorStatus, err = AuthCreateClassroomFindOriginMaterialDataFunc(createclassroom_dto, &file_data_dtos); err != nil {
		return errorStatus, err
	}

	// 마도가 되는 데이터 저장하는 로직
	if errorStatus, err = AuthCreateClassroomMakeMainDataFunc(c, db, teacher_id, createclassroom_dto, &pccontent_id, &teacher_uuid_data, &createlcassroomchapterandtopicnumber_dto); err != nil {
		return errorStatus, err
	}

	// 학생 데이터 생성하는 로직
	if errorStatus, err = AuthCreateClassroomMakeTokenDataFunc(c, db, pccontent_id, teacher_uuid_data, createclassroom_dto); err != nil {
		return errorStatus, err
	}

	// 파일 데이터 생성하는 로직
	if err = AuthCreateClassroomMakeMaterialFunc(c, db, file_data_dtos, pccontent_id, teacher_uuid_data); err != nil {
		return http.StatusInternalServerError, err
	}

	return 0, nil
}

// 해당 데이터 베이스에 카테고리와 과목 이름에 해당하는 값이 있는지 확인하는 로직
func AuthCreateClassroomCheckContentsFunc(createclassroom_dto *dtos.AuthCreateClassRoomDto, createclassroomchaptertopicnumber_dto *dtos.AuthCreateClassRoomChapterAndTopicNumberDto) (int, error) {

	// postgresql 접속
	var (
		postgresql_dsn string = os.Getenv("GO_DATABASE_POSTGRESQL")
		err            error
	)
	pq, err := sql.Open("postgres", postgresql_dsn)
	if err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusInternalServerError, errors.New("postgresql에 접속하는데 오류가 발생했습니다")
	}

	defer pq.Close()

	var (
		table_name string = os.Getenv("GO_DATABASE_CONTENT_TB_NAME")
	)

	if table_name == "" {
		return http.StatusInternalServerError, errors.New("환경변수에 데이터베이스 테이블 이름을 저장하지않았습니다")
	}

	queryText := "SELECT category, subject, chapter, topic FROM " + table_name

	queryText += "\nWHERE category_id = $1 AND subject = $2"

	rows, err := pq.Query(queryText, createclassroom_dto.Category_id, createclassroom_dto.Subject_name)
	if err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusInternalServerError, errors.New("postgresql에서 sql문을 작성하다가 오류가 발생했습니다")
	}

	// 데이터 확인 후 갯수 저장
	defer rows.Close()
	var (
		contentsData [][]string
	)

	for rows.Next() {
		var (
			category     string
			subject_name string
			chapter      string
			topic        string
		)

		if err = rows.Scan(&category, &subject_name, &chapter, &topic); err != nil {
			fmt.Println("시스템 오류: ", err.Error())
			return http.StatusInternalServerError, errors.New("쿼리에서 카테고리와 과목이름을 파싱하는데 오류가 발생했습니다")
		}

		contentsData = append(contentsData, []string{category, subject_name, chapter, topic})
	}

	var (
		prev_chapter  map[string]bool = map[string]bool{}
		chapter_count int             = 0
	)

	for _, content := range contentsData {
		counteKey := content[2]
		if !prev_chapter[counteKey] {
			prev_chapter[counteKey] = true
			chapter_count += 1
		}
	}
	createclassroomchaptertopicnumber_dto.Category = contentsData[0][0]
	createclassroomchaptertopicnumber_dto.Chapter_number = chapter_count
	createclassroomchaptertopicnumber_dto.Topic_number = len(contentsData)

	return 0, nil
}

// 반이름이 중복이 되는지 반이 중복이 되는지 확인하는 로직
func AuthCreateClassroomCheckMergeFunc(c context.Context, db *gorm.DB, createclassroom_dto *dtos.AuthCreateClassRoomDto, teacher_id *string) (int, error) {

	var (
		check_pccontent models.PersonalizedContent
		check_stnttoken models.StntToken
	)

	// 중복된 반 확인
	result := db.WithContext(c).Where("class_name = ? AND teacher_id = ?", createclassroom_dto.Class_name, *teacher_id).First(&check_pccontent)
	if result.Error != nil {
		if !errors.Is(result.Error, gorm.ErrRecordNotFound) {
			fmt.Println("시스템 오류: ", result.Error.Error())
			return http.StatusInternalServerError, errors.New("데이터 베이스에서 반이름에 해당하는 데이터를 찾는데 오류가 발생했습니다")
		}
	} else {
		return http.StatusNotFound, errors.New("반이름은 겹칠 수 없습니다")
	}

	// 중복된 학년 반 확인
	if result = db.WithContext(c).Where("grade = ? AND class_number = ? AND teacher_id = ?", createclassroom_dto.Grade, createclassroom_dto.Class_number, *teacher_id).First(&check_stnttoken); result.Error != nil {
		if !errors.Is(result.Error, gorm.ErrRecordNotFound) {
			fmt.Println("시스템 오류: ", result.Error.Error())
			return http.StatusInternalServerError, errors.New("데이터 베이스에서 학년 반에 해당하는 데이터를 찾는데 오류가 발생했습니다")
		}
	} else {
		return http.StatusNotAcceptable, errors.New("학년에 반은 한개만 가능합니다")
	}

	return 0, nil
}

// 데이터 베이스에 존재하는 origin 파일 확인
func AuthCreateClassroomFindOriginMaterialDataFunc(classroom_dto *dtos.AuthCreateClassRoomDto, file_data_dtos *[]dtos.AuthCreateClassRoomFileDto) (int, error) {
	var (
		db             *sql.DB
		postgresql_dsn string = os.Getenv("GO_DATABASE_POSTGRESQL")
		err            error
	)

	if db, err = sql.Open("postgres", postgresql_dsn); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusInternalServerError, errors.New("postgres에 접속하는데 오류가 발생했습니다")
	}

	var (
		sql_msg string = "SELECT file_path, file_type, content_id, topic_name, material_title FROM " + os.Getenv("GO_DATABASE_MATERIAL_TB_NAME")
		rows    *sql.Rows
	)
	sql_msg += "\nWHERE category_id = $1"

	if rows, err = db.Query(sql_msg, classroom_dto.Category_id.String()); err != nil {
		return http.StatusInternalServerError, errors.New("카테고리 아이디에 해당하는 데이터를 찾는데 오류가 발생했습니다")
	}

	defer db.Close()

	for rows.Next() {

		var (
			file_data_dto dtos.AuthCreateClassRoomFileDto
		)

		if err = rows.Scan(&file_data_dto.File_path, &file_data_dto.File_type, &file_data_dto.Content_id, &file_data_dto.Topic_name, &file_data_dto.Material_title); err != nil {
			fmt.Println("시스템 오류: ", err.Error())
			return http.StatusInternalServerError, errors.New("데이터 베이스에 찾은 데이터를 키에 넣는데 오류가 발생했습니다")
		}

		*file_data_dtos = append(*file_data_dtos, file_data_dto)
	}

	if err = rows.Err(); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스에서 행데이터를 파싱하는데 오류가 발생했습니다")
	}

	return 0, nil
}

// 새로운 마도가 되는 데이터 생성
func AuthCreateClassroomMakeMainDataFunc(c context.Context, db *gorm.DB, teacher_id string, createclassroom_dto *dtos.AuthCreateClassRoomDto, pccontent_id *uuid.UUID, teacher_uuid_data *uuid.UUID, createclassroomchapterandtopic_dto *dtos.AuthCreateClassRoomChapterAndTopicNumberDto) (int, error) {

	var (
		pccontent models.PersonalizedContent
	)

	// 선생님 아이디 파싱
	teacher_uuid, err := uuid.Parse(teacher_id)
	if err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusInternalServerError, errors.New("문자열을 uuid로 파싱하는데 오류가 발생했습니다")
	}

	*teacher_uuid_data = teacher_uuid

	// 데이터 입력 후 저장
	pccontent.Teacher_id = teacher_uuid
	pccontent.Class_name = createclassroom_dto.Class_name
	pccontent.Class_introduce = createclassroom_dto.Class_introduce
	pccontent.Category = createclassroomchapterandtopic_dto.Category
	pccontent.Category_id = createclassroom_dto.Category_id
	pccontent.Subject_name = createclassroom_dto.Subject_name
	pccontent.Student_number = createclassroom_dto.Student_numbers
	pccontent.Chapter_number = createclassroomchapterandtopic_dto.Chapter_number
	pccontent.Topic_number = createclassroomchapterandtopic_dto.Topic_number

	result := db.WithContext(c).Create(&pccontent)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("새로운 데이터를 만드는데 오류가 발생했습니다")
	}

	*pccontent_id = pccontent.Personalizedcontent_id

	return 0, nil
}

// 학생 토큰 데이터 생성
func AuthCreateClassroomMakeTokenDataFunc(c context.Context, db *gorm.DB, pccontent_id uuid.UUID, teacher_id uuid.UUID, createclassroom_dto *dtos.AuthCreateClassRoomDto) (int, error) {

	var (
		wg              sync.WaitGroup
		token_datas     chan string = make(chan string, createclassroom_dto.Student_numbers)
		stnttoken_datas []models.StntToken
	)

	wg.Add(1)
	go AuthCreateClassroomMakeTokenFunc(&wg, token_datas, createclassroom_dto.Student_numbers)
	wg.Wait()
	close(token_datas)

	var (
		student_number int = 1
	)

	for token_data := range token_datas {
		var (
			stnttoken_data   models.StntToken
			stnttoken_status string = strings.Split(os.Getenv("DATABASE_STUDENT_ACTIVE"), ",")[1]
		)

		stnttoken_data.Personalizedcontent_id = pccontent_id
		stnttoken_data.Status = stnttoken_status
		stnttoken_data.Student_token = token_data
		stnttoken_data.Teacher_id = teacher_id
		stnttoken_data.Grade = createclassroom_dto.Grade
		stnttoken_data.Class_number = createclassroom_dto.Class_number
		stnttoken_data.Student_number = student_number

		student_number++

		stnttoken_datas = append(stnttoken_datas, stnttoken_data)
	}

	// 데이터 저장
	result := db.WithContext(c).Create(&stnttoken_datas)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스에 여러개의 학생토큰 데이터를 저장하는데 오류가 발생했습니다")
	}

	return 0, nil

}

func AuthCreateClassroomMakeTokenFunc(wg *sync.WaitGroup, token_datas chan string, student_numbers int) {

	defer wg.Done()

	for i := 0; i < student_numbers; i++ {
		var (
			tokenNumber string
		)

		for idx := 0; idx < 15; idx++ {
			rand_number := rand.Intn(10)

			rand_number_str := strconv.Itoa(rand_number)
			tokenNumber += rand_number_str
		}

		token_datas <- tokenNumber
	}

}

// 기본 파일을 저장하는 로직
func AuthCreateClassroomMakeMaterialFunc(c context.Context, db *gorm.DB, file_data_dtos []dtos.AuthCreateClassRoomFileDto, pccontent_id uuid.UUID, teacher_id uuid.UUID) error {

	var (
		new_custom_material_models []models.CustomMaterial
	)

	for _, file_data_dto := range file_data_dtos {
		var (
			new_custom_material_model models.CustomMaterial
			system_statuses           []string = strings.Split(os.Getenv("DATABASE_MATERIAL_STATUS"), ",")
			system_types              []string = strings.Split(os.Getenv("DATABASE_MATERIAL_TYPE"), ",")
		)

		new_custom_material_model.Material_title = file_data_dto.Material_title
		new_custom_material_model.Personalized_id = pccontent_id
		new_custom_material_model.File_path = file_data_dto.File_path
		new_custom_material_model.File_type = file_data_dto.File_type
		new_custom_material_model.Status = system_statuses[len(system_statuses)-1]
		new_custom_material_model.Download_counts = 0
		new_custom_material_model.Marterial_type = system_types[0]
		new_custom_material_model.Teacher_name = teacher_id.String()
		new_custom_material_model.Content_id = file_data_dto.Content_id
		new_custom_material_model.Topic_name = file_data_dto.Topic_name

		new_custom_material_models = append(new_custom_material_models, new_custom_material_model)
	}

	result := db.WithContext(c).Create(&new_custom_material_models)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("데이터를 생성하는데 오류가 발생했습니다")
	}

	return nil
}

// 디테일한 정보를 받아오는 함수
func AuthGetClassroomDetailService(classroomid_dto *dtos.AuthClassIdDto, classroomDetail_dto *dtos.AuthClassDetailDto) (int, error) {

	var (
		db          *gorm.DB = settings.DB
		errorStatus int
		err         error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	if errorStatus, err = AuthGetClassroomDetailFindDataAndSaveFunc(c, db, classroomid_dto, classroomDetail_dto); err != nil {
		return errorStatus, err
	}

	return 0, nil
}

func AuthGetClassroomDetailFindDataAndSaveFunc(c context.Context, db *gorm.DB, classroomid_dto *dtos.AuthClassIdDto, classroomDetail_dto *dtos.AuthClassDetailDto) (int, error) {

	var (
		pccontent models.PersonalizedContent
	)

	// 데이터 찾기
	result := db.WithContext(c).Where("personalizedcontent_id = ?", classroomid_dto.Class_id).First(&pccontent)

	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스에서 아이디에 해당하는 디테일한 반 정보를 찾는데 오류가 발생했습니다")
	}

	// 데이터 부여하기
	classroomDetail_dto.Category = pccontent.Category
	classroomDetail_dto.Class_name = pccontent.Class_name
	classroomDetail_dto.Subject_name = pccontent.Subject_name

	return 0, nil
}

// 프로필 가져오기
func AuthGetProfileDataService(payload *dtos.Payload, user_profile_datas *dtos.AuthUserProfileDto) (int, error) {
	var (
		db  *gorm.DB = settings.DB
		err error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)

	defer cancel()

	// 유저 프로필 정보 가져오기
	if err = AuthGetProfileDataGetUserProfileDataFunc(c, db, payload, user_profile_datas); err != nil {
		return http.StatusInternalServerError, err
	}

	return 0, nil
}

// 프로필 데이터 가져오기
func AuthGetProfileDataGetUserProfileDataFunc(c context.Context, db *gorm.DB, payload *dtos.Payload, user_profile_datas *dtos.AuthUserProfileDto) error {
	var (
		user models.User
	)

	result := db.WithContext(c).Where("user_id", payload.User_id).First(&user)

	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("데이터 베이스에서 유저 정보를 찾는데 오류가 발생했습니다")
	}

	user_profile_datas.User_email = user.User_email
	user_profile_datas.User_name = user.User_name
	user_profile_datas.User_birthday = user.User_birthday.Format("2006-01-02")

	if user.User_phone != nil {
		user_profile_datas.User_phone = *user.User_phone
	}

	return nil

}

// 유저의 폰번호 수정
func AuthModifyPhoneService(payload *dtos.Payload, user_phone *dtos.AuthPhoneDto) (int, error) {
	var (
		db  *gorm.DB = settings.DB
		err error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)

	defer cancel()

	// 전화 번호 수정
	if err = AuthModifyPhoneFindUserAndModifyPhoneFunc(c, db, payload, user_phone); err != nil {
		return http.StatusInternalServerError, err
	}

	return 0, nil
}

// 유저의 정보를 찾고 비밀번호 수정
func AuthModifyPhoneFindUserAndModifyPhoneFunc(c context.Context, db *gorm.DB, payload *dtos.Payload, user_phone *dtos.AuthPhoneDto) error {

	var (
		user models.User
	)

	// 유저 정보 찾기
	result := db.WithContext(c).Where("user_id = ?", payload.User_id).First(&user)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("유저 아이디에 맞는 유저를 데이터베이스에 찾는데 오류가 발생했습니다")
	}

	// 유저 전화번호 수정
	user.User_phone = &user_phone.User_phone
	if result = db.WithContext(c).Save(&user); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("유저의 폰 번호를 업데이트 하는데 오류가 발생했습니다")
	}

	return nil
}

// 비밀번호 수정
func AuthModifyPasswordService(payload *dtos.Payload, user_password_datas *dtos.AuthModifyPasswordDto) (int, error) {

	var (
		db          *gorm.DB = settings.DB
		errorStatus int
		err         error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)

	defer cancel()

	// 비밀번호가 동일한지 확인하는 로직
	if user_password_datas.Origin_password == user_password_datas.New_password {
		return http.StatusBadRequest, errors.New("두 비밀번호가 동일합니다")
	}

	// 비밀번호 확인 후 수정
	if errorStatus, err = AuthModifyPasswordFindUserAndModifyPasswordFunc(c, db, payload, user_password_datas); err != nil {
		return errorStatus, err
	}

	return 0, nil
}

// 비밀번호를 확인하고 수정하는 로직
func AuthModifyPasswordFindUserAndModifyPasswordFunc(c context.Context, db *gorm.DB, payload *dtos.Payload, user_password_datas *dtos.AuthModifyPasswordDto) (int, error) {

	var (
		user models.User
		err  error
	)

	// 유저 정보 찾기
	result := db.WithContext(c).Where("user_id = ?", payload.User_id).First(&user)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스에서 유저의 정보를 찾는데 오류가 발생했습니다")
	}

	// 비밀번호 확인
	if err = bcrypt.CompareHashAndPassword(user.User_hash, []byte(user_password_datas.Origin_password)); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusNotAcceptable, errors.New("기존의 비밀번호가 다릅니다")
	}

	// 비밀번호 수정
	var (
		new_hash   []byte
		saltRounds int = 10
	)
	if new_hash, err = bcrypt.GenerateFromPassword([]byte(user_password_datas.New_password), saltRounds); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusInternalServerError, errors.New("비밀번호를 해쉬화 하는데 오류가 발생했습니다")
	}

	// 새로운 비밀번호 저장
	user.User_hash = new_hash
	if result = db.WithContext(c).Save(&user); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("새로운 비밀번호를 업데이트 하는데 오류가 발생했습니다")
	}

	return 0, nil
}

// 반정보 가져오기
func AuthGetClassroomNameService(class_id_dto *dtos.AuthClassIdDto, class_name_dto *dtos.AuthClassNameDto) (int, error) {

	var (
		db  *gorm.DB = settings.DB
		err error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)

	// 반 정보 저장
	defer cancel()
	if err = AuthGetClassroomNameFindDatabaseFunc(c, db, class_id_dto, class_name_dto); err != nil {
		return http.StatusInternalServerError, err
	}

	return 0, nil
}

func AuthGetClassroomNameFindDatabaseFunc(c context.Context, db *gorm.DB, class_id_dto *dtos.AuthClassIdDto, class_name_dto *dtos.AuthClassNameDto) error {

	var (
		pccontent models.PersonalizedContent
	)

	// 데이터베이스에서 반 테이블 찾기
	result := db.WithContext(c).Where("personalizedcontent_id = ?", class_id_dto.Class_id).First(&pccontent)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("반 정보를 데이터베이스에서 찾는데 오류가 발생했습니다")
	}

	class_name_dto.Class_name = pccontent.Class_name

	return nil

}

// 파일 저장
func AuthUploadProfileImgService(ctx *gin.Context, payload *dtos.Payload) (int, error) {

	var (
		db               *gorm.DB = settings.DB
		user             models.User
		origin_file_name string
		file_name        string
		errorStatus      int
		err              error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 예전 파일 이름과 모델 가져오기
	if err = AuthUploadProfileImgGetOriginFileFunc(c, db, payload, &user, &origin_file_name); err != nil {
		return http.StatusInternalServerError, err
	}

	// 예전 파일 삭제하고 새로운 파일 추가하기
	if errorStatus, err = AuthUploadProfileImgParseAndSaveFunc(ctx, &file_name, payload, origin_file_name); err != nil {
		return errorStatus, err
	}

	// 모델에 새로운 주소 추가하기
	if err = AuthUploadProfileImgSaveNewProfilePathFunc(c, db, &user, file_name); err != nil {
		return http.StatusInternalServerError, err
	}

	return 0, nil
}

// 파일 가져오기
func AuthUploadProfileImgGetOriginFileFunc(c context.Context, db *gorm.DB, payload *dtos.Payload, user *models.User, origin_file_name *string) error {

	result := db.WithContext(c).Where("user_id = ?", payload.User_id).First(user)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("유저 아이디에 해당하는 데이터베이스를 찾는데 오류가 발생했습니다")
	}

	if user.User_profile_img != nil {
		*origin_file_name = *user.User_profile_img
	}

	return nil
}

// 파일 파싱 후 파일 이름과 파일 저장
func AuthUploadProfileImgParseAndSaveFunc(ctx *gin.Context, file_name *string, payload *dtos.Payload, origin_file_name string) (int, error) {

	var (
		img_file_header *multipart.FileHeader
		err             error
	)

	if img_file_header, err = ctx.FormFile("img"); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusBadRequest, errors.New("파일의 헤더를 파싱하는데 오류가 발생했습니다")
	}
	// 파일 이름 저장
	*file_name = img_file_header.Filename

	// 파일이 이미지 파일이 맞는지 확인하는 로직
	var (
		file_name_list    []string = strings.Split(*file_name, ".")
		file_type         string   = file_name_list[len(file_name_list)-1]
		system_file_types []string = strings.Split(os.Getenv("DATABASE_FILE_TYPE"), ",")
		isFileTypeAllowed bool     = false
	)

	for _, system_file_type := range system_file_types {
		if file_type == system_file_type {
			isFileTypeAllowed = true
			break
		}
	}

	if !isFileTypeAllowed {
		return http.StatusBadRequest, errors.New("파일 타입을 다시 확인하세요")
	}

	// 파일의 크기가 10mb 이하가 맞는지 확인하는 로직
	var (
		isSizeAllowed bool = false
	)
	fileSize := img_file_header.Size

	if fileSize <= 10*1024*1024 {
		isSizeAllowed = true
	}

	if !isSizeAllowed {
		return http.StatusBadRequest, errors.New("파일의 사이즈가 10mb를 넘겼습니다")
	}

	// 파일 저장
	var (
		file_server    string = os.Getenv("FILE_SERVER_NAME")
		profile_server string = os.Getenv("FILE_SERVER_USER_PROFILE_NAME")
	)

	origin_path := filepath.Join(file_server, profile_server, payload.User_id.String(), origin_file_name)
	// 기존의 파일 삭제
	if origin_file_name != "" {
		if err = os.Remove(origin_path); err != nil {
			fmt.Println("시스템 오류: ", err.Error())
			return http.StatusInternalServerError, errors.New("파일을 삭제하는데 오류가 발생했습니다")
		}
	}

	// 파일 업로드
	profile_name := filepath.Join(file_server, profile_server, payload.User_id.String(), *file_name)
	if err = ctx.SaveUploadedFile(img_file_header, profile_name); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusInternalServerError, errors.New("프로필 이미지를 업로드 하는데 오류가 발생했습니다")
	}

	return 0, nil
}

// 새로운 파일 주소 저장
func AuthUploadProfileImgSaveNewProfilePathFunc(c context.Context, db *gorm.DB, user *models.User, file_name string) error {

	user.User_profile_img = &file_name

	result := db.WithContext(c).Save(user)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("새로운 파일을 저장하는데 오류가 발생했습니다")
	}

	return nil
}

// 유저 타입이 선생인지 아닌지 확인하는 로직
func AuthCheckTeacherService(payload *dtos.Payload) error {

	var (
		system_user_types []string = strings.Split(os.Getenv("DATABASE_USER_TYPE"), ",")
	)

	if payload.Sub.User_type != system_user_types[1] {
		return errors.New("선생님만 이 서비스를 이용할 수 있습니다")
	}

	return nil
}

// 게시판 생성
func AuthCreateNoticeService(ctx *gin.Context, payload *dtos.Payload) (int, error) {
	// 변수 관리
	var (
		db          *gorm.DB = settings.DB
		formData    *multipart.Form
		notice_data dtos.NoticeCreateDto
		notice_id   uuid.UUID
		file_paths  []byte
		errorStatus int
		err         error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 클라이언트에서 데이터 추출
	if formData, errorStatus, err = AuthCreateNoticeGetFormDataFunc(ctx, &notice_data, &notice_id); err != nil {
		return errorStatus, err
	}

	// 파일을 저장
	if err = AuthCreateNoticeSaveFileFunc(ctx, formData, notice_data.Class_id, notice_id, &file_paths); err != nil {
		return http.StatusInternalServerError, err
	}

	// 데이터 베이스 저장
	if err = AuthCreateNoticeCreateDatabaseFunc(c, db, &notice_data, payload, &file_paths); err != nil {
		return http.StatusInternalServerError, err
	}

	return 0, nil
}

// 폼데이터에서 데이터 추출
func AuthCreateNoticeGetFormDataFunc(ctx *gin.Context, notice_data *dtos.NoticeCreateDto, notice_id *uuid.UUID) (*multipart.Form, int, error) {

	var (
		notice_data_set map[string]string = make(map[string]string, 4)
		err             error
	)

	// form데이터 읽기
	formData, err := ctx.MultipartForm()
	if err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return nil, http.StatusBadRequest, errors.New("클라이언트에서 보낸 multipartform 데이터를 읽는데 오류가 발생했습니다")
	}

	// notice_id 읽기
	*notice_id = uuid.New()
	notice_data_set["notice_id"] = notice_id.String()

	// notice_data 읽기
	for _, title := range []string{"notice_title", "notice_comment", "class_id"} {
		if data, exists := formData.Value[title]; exists && len(data) > 0 {
			notice_data_set[title] = data[0]
		} else {
			return nil, http.StatusBadRequest, errors.New("클라이언트 폼에서 보낸 데이터를 읽는데 오류가 발생했습니다")
		}
	}

	// 파싱하고 검증하기
	if notice_data_set_byte, err := json.Marshal(&notice_data_set); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return nil, http.StatusInternalServerError, errors.New("notice data를 직렬화 하는데 오류가 발생했습니다")
	} else {
		if err = json.Unmarshal(notice_data_set_byte, notice_data); err != nil {
			fmt.Println("시스템 오류: ", err.Error())
			return nil, http.StatusInternalServerError, errors.New("notice data를 역직렬화 하는데 오류가 발생했습니다")
		}
	}

	validate := validator.New()
	if err = validate.Struct(notice_data); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return nil, http.StatusBadRequest, errors.New("게시판 데이터를 검증하는데 오류가 발생했습니다")
	}

	return formData, 0, nil

}

// 폼데이터의 데이터 파일 저장 하기
func AuthCreateNoticeSaveFileFunc(ctx *gin.Context, formData *multipart.Form, class_id uuid.UUID, notice_id uuid.UUID, file_paths *[]byte) error {

	var (
		file_server   string = os.Getenv("FILE_SERVER_NAME")
		notice_server string = os.Getenv("FILE_SERVER_NOTICE_DATA")
		file_names    []string
		err           error
	)

	// 파일 데이터 가져오기
	files := formData.File["notice_files"]

	// 파일의 갯수가 0 라면
	if len(files) == 0 {
		return nil
	}

	// 메인 파일 지정
	if file_server == "" || notice_server == "" {
		return errors.New("환경변수에 서버 이름을 적지 않았습니다")
	}
	file_main_path := path.Join(file_server, notice_server, class_id.String(), notice_id.String())

	if err = os.MkdirAll(file_main_path, os.FileMode(0755)); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return errors.New("파일을 생성하는데 오류가 발생했습니다")
	}

	// 파일 크기 검증
	var (
		fileSize int = 0
	)
	for _, file := range files {
		fileSize += int(file.Size)
	}

	if fileSize > (10 * 1024 * 1024) {
		return errors.New("파일의 크기는 10mb를 넘을수 없습니다")
	}

	// 본격적인 파일 저장
	for _, file := range files {
		file_name := file.Filename

		file_names = append(file_names, file_name)

		file_path := path.Join(file_main_path, file_name)

		if err = ctx.SaveUploadedFile(file, file_path); err != nil {
			fmt.Println("시스템 오류: ", err.Error())
			return errors.New("파일을 저장하는데 오류가 발생했습니다")
		}
	}

	// 파일 바이트화
	if *file_paths, err = json.Marshal(&file_names); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return errors.New("파일의 이름들을 저장하는데 오류가 발생했습니다")
	}

	return nil
}

// 데이터베이스에 정보 저장
func AuthCreateNoticeCreateDatabaseFunc(c context.Context, db *gorm.DB, notice_data *dtos.NoticeCreateDto, payload *dtos.Payload, file_paths *[]byte) error {

	var (
		new_notice            models.Notice
		system_notice_statues []string = strings.Split(os.Getenv("DATABASE_NOTICE_STATUS"), ",")
	)

	new_notice.Notice_id = notice_data.Notice_id
	new_notice.Personalized_id = notice_data.Class_id
	new_notice.Notice_title = notice_data.Notice_title
	new_notice.Notice_comment = notice_data.Notice_comment
	new_notice.View_count = 0
	new_notice.Status = system_notice_statues[0]

	// 파일 이름이 있다면 저장
	if file_paths != nil && len(*file_paths) != 0 {
		new_notice.File_path = file_paths
	}

	// 게시자 이름
	var (
		user models.User
	)
	result := db.WithContext(c).Where("user_id = ?", payload.User_id).First(&user)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("데이터 베이스에서 유저 아이디에 해당하는 유저 테이블을 찾는데 오류가 발생했습니다")
	}

	new_notice.Author = user.User_name + "(" + payload.Sub.Email + ")"

	// 데이터 베이스 저장
	if result = db.WithContext(c).Create(&new_notice); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("새로운 게시판 데이터를 저장하는데 오류가 발생했습니다")
	}

	return nil
}

// 게시판 리스트를 가져오는 함수
func AuthGetNoticeListsService(notice_list_data *dtos.NoticeListDto, notice_lists *[]dtos.NoticeListsDto, notice_number *int) (int, error) {

	var (
		db          *gorm.DB = settings.DB
		errorStatus int
		err         error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 데이터 베이스에서 데이터 가져오기
	if errorStatus, err = AuthGetNoticeListsFindDataFunc(c, db, notice_list_data, notice_lists, notice_number); err != nil {
		return errorStatus, err
	}

	return 0, nil
}

func AuthGetNoticeListsFindDataFunc(c context.Context, db *gorm.DB, notice_list_data *dtos.NoticeListDto, notice_lists *[]dtos.NoticeListsDto, notice_numbers *int) (int, error) {

	var (
		notices []models.Notice
	)

	// 데이터 찾기
	result := db.WithContext(c).Where("personalized_id = ?", notice_list_data.Class_id).Order("created_at desc").Find(&notices)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스에서 class_id에 해당하는 데이터를 찾는데 오류가 발생했습니다")
	}

	// 총 갯수 입력
	*notice_numbers = len(notices)

	// 갯수 확인
	if *notice_numbers == 0 {
		return 0, nil
	}

	// 갯수 찾기
	var (
		start_numbers int = 5 * (notice_list_data.Notice_number - 1)
		total_notice  int = len(notices)
		last_numbers  int
	)

	if total_notice < start_numbers {
		return http.StatusBadRequest, errors.New("리스트 번호를 다시 확인해주세요")
	}

	if total_notice > 5*(notice_list_data.Notice_number) {
		last_numbers = 5 * (notice_list_data.Notice_number)
	} else {
		last_numbers = total_notice
	}

	// 리스트 부여
	var (
		notice_number     int             = start_numbers
		notice_model_list []models.Notice = notices[start_numbers:last_numbers]
	)

	for _, notice_model := range notice_model_list {
		var (
			notice_list dtos.NoticeListsDto
		)
		notice_list.Notice_id = notice_model.Notice_id
		notice_list.Notice_title = notice_model.Notice_title
		notice_list.Notice_comment = notice_model.Notice_comment
		notice_list.Notice_number = notice_number
		notice_number++

		*notice_lists = append(*notice_lists, notice_list)
	}

	return 0, nil
}

// 데이터 삭제하기
func AuthDeleteNoticeService(noticeIdDto *dtos.NoticeIdDto) (int, error) {

	var (
		db          *gorm.DB = settings.DB
		errorStatus int
		err         error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)

	defer cancel()
	if errorStatus, err = AuthDeleteNoticeFindDataFunc(c, db, noticeIdDto); err != nil {
		return errorStatus, err
	}

	return 0, nil
}

// 데이터 를 찾고 삭제 테이블에 옮기고 삭제
func AuthDeleteNoticeFindDataFunc(c context.Context, db *gorm.DB, noticeIdDto *dtos.NoticeIdDto) (int, error) {
	var (
		notice models.Notice
	)

	result := db.WithContext(c).Where("notice_id = ?", noticeIdDto.Notice_id).First(&notice)

	if result.Error != nil {
		if errors.Is(result.Error, gorm.ErrRecordNotFound) {
			return http.StatusBadRequest, errors.New("클라이언트에서 보낸 notice id를 다시 확인해주세요")
		} else {
			fmt.Println("시스템 오류: ", result.Error.Error())
			return http.StatusInternalServerError, errors.New("데이터 베이스에서 notice 아이디에 해당하는 데이터를 찾는데 오류가 발생했습니다")
		}
	}

	// 삭제 테이블에 추가
	var (
		delete_notice models.DeleteNotice
	)
	delete_notice.Notice_id = notice.Notice_id
	delete_notice.Personalized_id = notice.Personalized_id
	delete_notice.Notice_title = notice.Notice_title
	delete_notice.Notice_comment = notice.Notice_comment
	delete_notice.Author = notice.Author

	if notice.File_path != nil {
		delete_notice.File_path = notice.File_path
	}

	if result = db.WithContext(c).Create(&delete_notice); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("삭제 테이블을 추가하는데 오류가 발생했습니다")
	}

	// 테이블 삭제
	if result = db.WithContext(c).Unscoped().Delete(&notice); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("테이블을 삭제하는데 오류가 발생했습니다")
	}

	return 0, nil

}

// 파일을 추가 한다
func AuthCreateMaterialService(ctx *gin.Context, payload *dtos.Payload) (int, error) {

	var (
		db             *gorm.DB = settings.DB
		material_id    uuid.UUID
		material_datas dtos.MaterialCreateDto
		errorStatus    int
		err            error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 데이터 추출 + 아이디 추출 + 파일 저장
	if errorStatus, err = AuthCreateMaterialGetFormFunc(c, ctx, &material_datas, &material_id, db, payload); err != nil {
		return errorStatus, err
	}

	// 데이터 베이스에 추가 한다
	if err = AuthCreateMaterialCreateDatabaseFunc(c, db, &material_datas); err != nil {
		return http.StatusInternalServerError, err
	}

	return 0, nil

}

// 데이터 추출후 저장
func AuthCreateMaterialGetFormFunc(c context.Context, ctx *gin.Context, material_datas *dtos.MaterialCreateDto, material_id *uuid.UUID, db *gorm.DB, payload *dtos.Payload) (int, error) {

	var (
		formData *multipart.Form
		err      error
	)

	// 폼데이터
	if formData, err = ctx.MultipartForm(); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusBadRequest, errors.New("폼 데이터를 파싱하는데 오류가 발생했습니다")
	}
	*material_id = uuid.New()

	// 데이터 추출 (선생님 이름, 파일 제목, 타입은 아직 추출 안함)
	var (
		material_data_set map[string]string = make(map[string]string, 8)
		data_names        []string          = []string{
			"class_id", "material_title", "content_id", "topic_name",
		}
	)

	for _, data_name := range data_names {
		if data, exists := formData.Value[data_name]; exists && len(data) > 0 {
			material_data_set[data_name] = data[0]
		}
	}
	material_data_set["material_id"] = material_id.String()

	// 파일 추출
	fileHeader := formData.File["file"][0]
	material_data_set["file_path"] = fileHeader.Filename
	filenames := strings.Split(fileHeader.Filename, ".")
	material_data_set["file_type"] = filenames[len(filenames)-1]

	// 파일 크기 확인
	fileSize := fileHeader.Size
	if fileSize > 10*1024*1024 {
		return http.StatusBadRequest, errors.New("데이터 크기는 최대 10mb 입니다")
	}
	// 파일 저장
	var (
		file_server     string = os.Getenv("FILE_SERVER_NAME")
		material_server string = os.Getenv("FILE_SERVER_MATERIAL_NAME")
	)
	server := path.Join(file_server, material_server, material_data_set["class_id"], material_data_set["material_id"])
	if err = os.MkdirAll(server, os.FileMode(0755)); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusInternalServerError, errors.New("디렉토리를 만드는데 오류가 발생했습니다")
	}
	file_path := path.Join(server, material_data_set["file_path"])
	if err = ctx.SaveUploadedFile(fileHeader, file_path); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusInternalServerError, errors.New("파일을 저장하는데 오류가 발생했습니다")
	}

	// 선생님 성함 파싱
	var (
		user models.User
	)
	result := db.WithContext(c).Where("user_id = ?", payload.User_id).First(&user)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("유저 데이터를 읽는데 오류가 발생했습니다")
	}
	material_data_set["teacher_name"] = user.User_name + "(" + payload.Sub.Email + ")"

	// 데이터 셋 저장
	var (
		material_data_set_byte []byte
	)
	if material_data_set_byte, err = json.Marshal(&material_data_set); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusInternalServerError, errors.New("데이터 셋을 역직렬화 하는데 오류가 발생했습니다")
	}
	if err = json.Unmarshal(material_data_set_byte, material_datas); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusBadRequest, errors.New("클라이언트 폼을 파싱하는데 오류가 발생했습니다")
	}

	// 검증
	validate := validator.New()
	if err = validate.Struct(material_datas); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusBadRequest, errors.New("클라이언트 폼에 보낸 데이터를 다시 확인하세요")
	}

	return 0, nil

}

// 데이터 베이스에 저장
func AuthCreateMaterialCreateDatabaseFunc(c context.Context, db *gorm.DB, material_datas *dtos.MaterialCreateDto) error {
	var (
		new_material_data models.CustomMaterial
	)

	// 기본 적인 정보
	new_material_data.Custom_material_id = material_datas.Material_id
	new_material_data.Personalized_id = material_datas.Class_id
	new_material_data.Material_title = material_datas.Material_title
	new_material_data.File_path = material_datas.File_path
	new_material_data.File_type = material_datas.File_type
	new_material_data.Download_counts = 0
	new_material_data.Teacher_name = material_datas.Teacher_name
	new_material_data.Content_id = material_datas.Content_id
	new_material_data.Topic_name = material_datas.Topic_name

	// 시스템 정보
	var (
		system_statuses []string = strings.Split(os.Getenv("DATABASE_MATERIAL_STATUS"), ",")
		system_types    []string = strings.Split(os.Getenv("DATABASE_MATERIAL_TYPE"), ",")
	)
	new_material_data.Status = system_statuses[1]
	new_material_data.Marterial_type = system_types[1]

	// 데이터베이스 저장
	result := db.WithContext(c).Create(&new_material_data)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("데이터 베이스에 새로운 데이터를 저장하는데 오류가 발생했습니다")
	}

	return nil
}

// material 데이터 가져오기
func AuthGetMaterialListService(payload *dtos.Payload, materialListDto *dtos.ClassIdVerMaterialIdDto, materialDatas *[]dtos.MaterialListDto, material_lists_length *int) (int, error) {
	var (
		db          *gorm.DB = settings.DB
		errorStatus int
		err         error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)

	defer cancel()
	// 데이터 가져오기
	if errorStatus, err = AuthGetMaterialListGetDatasFunc(c, db, payload, materialListDto, materialDatas, material_lists_length); err != nil {
		return errorStatus, err
	}

	return 0, nil
}

// 데이터 가져오기
func AuthGetMaterialListGetDatasFunc(c context.Context, db *gorm.DB, payload *dtos.Payload, materialListDto *dtos.ClassIdVerMaterialIdDto, materialDatas *[]dtos.MaterialListDto, material_lists_length *int) (int, error) {

	var (
		material_data_models []models.CustomMaterial
		result               *gorm.DB
	)

	// 데이터 찾기
	if payload.Sub.User_type == "TEACHER" {
		result = db.WithContext(c).Where("personalized_id = ?", materialListDto.Class_id).Order("status ASC").Order("created_at DESC").Order("id DESC").Find(&material_data_models)
	} else {
		var (
			system_material_statuses []string = strings.Split(os.Getenv("DATABASE_MATERIAL_STATUS"), ",")
		)
		result = db.WithContext(c).Where("personalized_id = ? AND status = ?", materialListDto.Class_id, system_material_statuses[0]).Order("created_at DESC").Order("id DESC").Find(&material_data_models)
	}

	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스에서 데이터를 찾는데 오류가 발생했습니다")
	}

	// 갯수가 0 개면 여기서 나간다
	*material_lists_length = len(material_data_models)
	if *material_lists_length == 0 {
		return 0, nil
	}

	// 순서에 맞게 가져오기
	var (
		start_number int = 5 * (materialListDto.Material_number - 1)
		last_number  int
	)

	if len(material_data_models) < start_number {
		return http.StatusBadRequest, errors.New("클라이언트에서 보낸 숫자를 다시 확인해주세요")
	}

	if len(material_data_models) < 5*materialListDto.Material_number {
		last_number = len(material_data_models)
	} else {
		last_number = 5 * materialListDto.Material_number
	}

	want_material_datas := material_data_models[start_number:last_number]

	for _, material_data := range want_material_datas {
		var (
			materialData dtos.MaterialListDto
		)

		materialData.Material_id = material_data.Custom_material_id
		materialData.Material_title = material_data.Material_title
		materialData.Material_type = material_data.Marterial_type
		materialData.Topic_name = material_data.Topic_name

		var (
			system_statuses []string = strings.Split(os.Getenv("DATABASE_MATERIAL_STATUS"), ",")
		)
		if material_data.Status == system_statuses[0] {
			materialData.Status = "비공유"
		} else {
			materialData.Status = "공유"
		}

		if err := materialData.CheckType(); err != nil {
			return http.StatusInternalServerError, errors.New("데이터를 만드는데 오류가 발생했습니다")
		}

		*materialDatas = append(*materialDatas, materialData)
	}

	return 0, nil

}

// 커스텀 material데이터 삭제하기
func AuthDeleteMaterialService(material_id *dtos.MaterialIdDto) (int, error) {

	var (
		db            *gorm.DB = settings.DB
		material_data models.CustomMaterial
		errorStatus   int
		err           error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 삭제 데이터 찾기
	if errorStatus, err = AuthDeleteMaterialFindDataFunc(c, db, material_id, &material_data); err != nil {
		return errorStatus, err
	}

	// 삭제 테이블 추가
	if err = AuthDeleteMaterialAddDeleteDataFunc(c, db, &material_data); err != nil {
		return http.StatusInternalServerError, err
	}

	// 데이터 삭제
	if err = AuthDeleteMaterialDeleteFunc(c, db, &material_data); err != nil {
		return http.StatusInternalServerError, err
	}

	return 0, nil
}

func AuthDeleteMaterialFindDataFunc(c context.Context, db *gorm.DB, material_id *dtos.MaterialIdDto, material_data *models.CustomMaterial) (int, error) {

	result := db.WithContext(c).Where("custom_material_id = ?", material_id.Material_id).First(material_data)

	if result.Error != nil {
		if errors.Is(result.Error, gorm.ErrRecordNotFound) {
			return http.StatusBadRequest, errors.New("클라이언트에서 보낸 아이디를 다시 확인해주세요")
		} else {
			fmt.Println("시스템 오류: ", result.Error.Error())
			return http.StatusInternalServerError, errors.New("데이터 베이스에서 해당 데이터를 찾는데 오류가 발생했습니다")
		}
	}

	var (
		system_material_type []string = strings.Split(os.Getenv("DATABASE_MATERIAL_TYPE"), ",")
	)

	// 오리진 인지 확인
	if material_data.Marterial_type == system_material_type[0] {
		return http.StatusNotAcceptable, errors.New("오리진은 삭제할 수 없습니다")
	}

	return 0, nil
}

// 삭제 데이터 추가
func AuthDeleteMaterialAddDeleteDataFunc(c context.Context, db *gorm.DB, material_data *models.CustomMaterial) error {
	var (
		delete_material_data models.DeleteCustomMaterial
	)

	delete_material_data.Custom_material_id = material_data.Custom_material_id
	delete_material_data.Personalized_id = material_data.Personalized_id
	delete_material_data.File_path = material_data.File_path
	delete_material_data.File_type = material_data.File_type
	delete_material_data.Download_counts = material_data.Download_counts
	delete_material_data.Material_type = material_data.Marterial_type
	delete_material_data.Material_title = material_data.Material_title

	result := db.WithContext(c).Create(&delete_material_data)
	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("삭제 데이터를 추가하였습니다")
	}

	return nil
}

// 데이터 삭제
func AuthDeleteMaterialDeleteFunc(c context.Context, db *gorm.DB, material_data *models.CustomMaterial) error {

	result := db.WithContext(c).Unscoped().Delete(material_data)

	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("데이터를 삭제하는데 오류가 발생했습니다")
	}

	return nil
}

// 공유 비공유 변경
func AuthMaterialShareService(materialShareDatas *dtos.MaterialShareDto) (int, error) {
	var (
		db  *gorm.DB = settings.DB
		err error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// 데이터 찾고 공유로 바꾸기
	if err = AuthMaterialShareFindAndChangeDataFunc(c, db, materialShareDatas); err != nil {
		return http.StatusInternalServerError, err
	}

	return 0, nil
}

func AuthMaterialShareFindAndChangeDataFunc(c context.Context, db *gorm.DB, materialShareDatas *dtos.MaterialShareDto) error {

	// 데이터 찾기
	var (
		material_datas models.CustomMaterial
	)

	result := db.WithContext(c).Where("custom_material_id = ?", materialShareDatas.Material_id).First(&material_datas)

	if result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("데이터 베이스에서 material 데이터를 찾는데 오류가 발생했습니다")
	}

	var (
		system_material_types []string = strings.Split(os.Getenv("DATABASE_MATERIAL_STATUS"), ",")
	)

	// 데이터 변경
	if materialShareDatas.Material_type == "공유" {
		material_datas.Status = system_material_types[0]
	} else {
		material_datas.Status = system_material_types[1]
	}

	// 데이터 수정
	if result = db.WithContext(c).Save(&material_datas); result.Error != nil {
		fmt.Println("시스템 오류: ", result.Error.Error())
		return errors.New("데이터 를 수정하는데 오류가 발생했습니다")
	}

	return nil
}

// 챕터와 토픽의 내용을 가져오는 서비스
func AuthEtcGetChapterAndTopicService(classIdDto *dtos.AuthClassIdDto, chapterAndTopicDatas *[]dtos.ChapterTopicDto) (int, error) {

	var (
		db          *gorm.DB = settings.DB
		category_id uuid.UUID
		errorStatus int
		err         error
	)
	c, cancel := context.WithTimeout(context.Background(), time.Second*100)
	defer cancel()

	// category_id 가져오기
	if errorStatus, err = AuthEtcGetChapterAndTopicGetCategoryIdFunc(c, db, classIdDto, &category_id); err != nil {
		return errorStatus, err
	}

	// postgresql 데이터 베이스와 연결하기
	var (
		sql_db *sql.DB
	)
	if sql_db, err = AuthEtcGetChapterAndTopicAccessDbFunc(); err != nil {
		return http.StatusInternalServerError, err
	}
	defer sql_db.Close()

	// 데이터 가져오기
	if errorStatus, err = AuthEtcGetChapterAndTopicGetContentsFunc(sql_db, &category_id, chapterAndTopicDatas); err != nil {
		return errorStatus, err
	}

	return 0, nil
}

// 카테고리 아이디 가져오는 로직
func AuthEtcGetChapterAndTopicGetCategoryIdFunc(c context.Context, db *gorm.DB, classIdDto *dtos.AuthClassIdDto, category_id *uuid.UUID) (int, error) {

	var (
		pccontent models.PersonalizedContent
	)

	if result := db.WithContext(c).Where("personalizedcontent_id = ?", classIdDto.Class_id).First(&pccontent); result.Error != nil {
		if errors.Is(result.Error, gorm.ErrRecordNotFound) {
			return http.StatusBadRequest, errors.New("class_id를 다시 확인해주세요")
		} else {
			fmt.Println("시스템 오류: ", result.Error.Error())
			return http.StatusInternalServerError, errors.New("개인화 데이터를 가져오는데 오류가 발생했습니다")
		}
	}

	*category_id = pccontent.Category_id

	return 0, nil
}

// 데이터 베이스 연결
func AuthEtcGetChapterAndTopicAccessDbFunc() (*sql.DB, error) {

	var (
		sql_conn string = os.Getenv("GO_DATABASE_POSTGRESQL")
		err      error
	)

	if sql_conn == "" {
		return nil, errors.New("환경 변수에 sql dsn이 설정되어 있지 않습니다")
	}

	sql_db, err := sql.Open("postgres", sql_conn)
	if err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return nil, errors.New("postgresql에 접속하는데 오류가 발생했습니다")
	}

	return sql_db, nil
}

// 데이터 가져오기

type ChapterAndTopicDataDto struct {
	Content_id     uuid.UUID `json:"content_id"`
	Chapter        string    `json:"chapter"`
	Chapter_number int       `json:"chapter_number"`
	Topic          string    `json:"topic"`
	Topic_number   int       `json:"topic_number"`
}

// 함수
func AuthEtcGetChapterAndTopicGetContentsFunc(sql_db *sql.DB, category_id *uuid.UUID, chapterAndTopicDatas *[]dtos.ChapterTopicDto) (int, error) {

	var (
		category_sub string = `
		SELECT content_id, chapter, chapter_number, topic, topic_number 
		FROM "BNVL_CONTENT_TB" 
		WHERE category_id = $1;
		`
	)

	// 카테고리에서 데이터 읽기
	rows, err := sql_db.Query(category_sub, category_id)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			return http.StatusNotAcceptable, errors.New("저장된 category id가 잘못되었습니다")
		} else {
			fmt.Println("시스템 오류: ", err.Error())
			return http.StatusInternalServerError, errors.New("데이터 베이스에서 category id에 해당하는 데이터를 찾는데 오류가 발생했습니다")
		}
	}
	defer rows.Close()

	// 데이터 가져오기
	var (
		chapterAndTopicChan chan ChapterAndTopicDataDto = make(chan ChapterAndTopicDataDto)
		wg                  sync.WaitGroup
	)
	wg.Add(1)
	go AuthEtcGetChapterAndTopicGetContentsFindDataFunc(&wg, rows, chapterAndTopicChan)
	go func() {
		wg.Wait()
		close(chapterAndTopicChan)
	}()

	if err = rows.Err(); err != nil {
		fmt.Println("시스템 오류: ", err.Error())
		return http.StatusInternalServerError, errors.New("데이터 베이스를 보는중 오류가 발생했습니다")
	}

	// 데이터 대입 하기
	for chapterAndTopic := range chapterAndTopicChan {
		var (
			isTopics bool = false
		)

		for i := range *chapterAndTopicDatas {
			if chapterAndTopic.Chapter == (*chapterAndTopicDatas)[i].Chapter_name {
				var topicDatas dtos.TopicsDto
				topicDatas.Content_id = chapterAndTopic.Content_id
				topicDatas.Topic_name = chapterAndTopic.Topic
				topicDatas.Topic_number = chapterAndTopic.Topic_number
				(*chapterAndTopicDatas)[i].Topics = append((*chapterAndTopicDatas)[i].Topics, topicDatas)
				isTopics = true
				break
			}
		}

		if !isTopics {
			var (
				chapterAndTopicData dtos.ChapterTopicDto = dtos.ChapterTopicDto{
					Chapter_name:   chapterAndTopic.Chapter,
					Chapter_number: chapterAndTopic.Chapter_number,
					Topics: []dtos.TopicsDto{
						{
							Topic_name:   chapterAndTopic.Topic,
							Topic_number: chapterAndTopic.Topic_number,
							Content_id:   chapterAndTopic.Content_id,
						},
					},
				}
			)
			*chapterAndTopicDatas = append(*chapterAndTopicDatas, chapterAndTopicData)
		}
	}

	// 데이터 정렬
	sort.Slice(*chapterAndTopicDatas, func(a, b int) bool {
		return (*chapterAndTopicDatas)[a].Chapter_number < (*chapterAndTopicDatas)[b].Chapter_number
	})

	for i := range *chapterAndTopicDatas {
		(*chapterAndTopicDatas)[i].SortTopicData()
	}

	return 0, nil
}

func AuthEtcGetChapterAndTopicGetContentsFindDataFunc(wg *sync.WaitGroup, rows *sql.Rows, chapterAndTopicChan chan ChapterAndTopicDataDto) {
	defer wg.Done()

	for rows.Next() {
		var chapterAndTopic ChapterAndTopicDataDto

		if err := rows.Scan(&chapterAndTopic.Content_id, &chapterAndTopic.Chapter, &chapterAndTopic.Chapter_number, &chapterAndTopic.Topic, &chapterAndTopic.Topic_number); err != nil {
			fmt.Println("시스템 오류: ", err.Error())
			continue
		}

		chapterAndTopicChan <- chapterAndTopic
	}
}
