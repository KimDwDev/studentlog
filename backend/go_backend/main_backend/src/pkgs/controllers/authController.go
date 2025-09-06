package controllers

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/kimdwan/bnv_lite/src/dtos"
	"github.com/kimdwan/bnv_lite/src/pkgs/services"
)

func AuthLogoutController(ctx *gin.Context) {

	// payload 가져오기
	payload, err := services.AuthParsePayloadService(ctx)
	if err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 데이터베이스에서 로그아웃 시키기
	if errorStatus, err := services.AuthLogoutService(payload); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.SetSameSite(http.SameSiteLaxMode)
	ctx.SetCookie("Authorization", "", 24*60*60, "", "", false, true)
	ctx.JSON(http.StatusOK, gin.H{
		"message": "로그아웃 되었습니다.",
	})

}

// 이메일
func AuthGetEmailController(ctx *gin.Context) {
	payload, err := services.AuthParsePayloadService(ctx)

	if err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"email": payload.Sub.Email,
	})
}

// 학생이름
func AuthGetUserNameController(ctx *gin.Context) {
	var (
		payload     *dtos.Payload
		user_name   string
		errorStatus int
		err         error
	)

	// payload 파싱
	if payload, err = services.AuthParsePayloadService(ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusInternalServerError)
		return
	}

	// 유저이름 가져오기
	if errorStatus, err = services.AuthGetUserNameService(payload, &user_name); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"user_name": user_name,
	})
}

// 유저 프로필 가져오기
func AuthGetUserProfileController(ctx *gin.Context) {
	var (
		payload     *dtos.Payload
		profile_dto dtos.PictureDto
		errorStatus int
		err         error
	)

	// payload 파싱하기
	if payload, err = services.AuthParsePayloadService(ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusInternalServerError)
		return
	}

	// 프로필 dto 받아오기
	if errorStatus, err = services.AuthGetUserProfileService(payload, &profile_dto); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, profile_dto)
}

// 쿠폰 번호 확인 로직
func AuthCheckCouponController(ctx *gin.Context) {
	var (
		payload         *dtos.Payload
		coupon_code_dto *dtos.CouponCodeDto
		errorStatus     int
		err             error
	)

	// payload 파싱
	if payload, err = services.AuthParsePayloadService(ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 클라이언트 폼 파싱
	if coupon_code_dto, err = services.AuthParseBodyService[dtos.CouponCodeDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// payload와 coupon 코드를 활용한 번호 확인 후 선생님 체킹
	if errorStatus, err = services.AuthCheckCouponService(payload, coupon_code_dto); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"message": "쿠폰 등록이 완료되었습니다.",
	})
}

// 이름으로 찾아보기
func AuthFindClassroomController(ctx *gin.Context) {

	var (
		teacher_id           string = ctx.GetString("teacher_id")
		classname_dto        *dtos.AuthClassNameDto
		classroom_intro_dtos []dtos.AuthClassIntroduceDto
		errorStatus          int
		err                  error
	)

	// 클라이언트에 보낸 데이터를 파싱
	if classname_dto, err = services.AuthParseBodyService[dtos.AuthClassNameDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 데이터 찾고 가져오기
	if errorStatus, err = services.AuthFindClassroomService(teacher_id, classname_dto, &classroom_intro_dtos); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, classroom_intro_dtos)
}

// 전체 데이터 가져오기
func AuthFindClassroomsController(ctx *gin.Context) {

	var (
		teacher_id           string = ctx.GetString("teacher_id")
		classroom_intro_dtos []dtos.AuthClassIntroduceDto
		errorStatus          int
		err                  error
	)

	// 데이터를 찾고 보내기
	if errorStatus, err = services.AuthFindClassroomsService(teacher_id, &classroom_intro_dtos); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, classroom_intro_dtos)

}

// 수업 삭제하기
func AuthDeleteClassroomController(ctx *gin.Context) {

	var (
		classroom_id *dtos.AuthClassIdDto
		errorStatus  int
		err          error
	)

	// 클라이언트에 폼을 파싱함
	if classroom_id, err = services.AuthParseBodyService[dtos.AuthClassIdDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 서비스 운영
	if errorStatus, err = services.AuthDeleteClassroomService(classroom_id); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"message": "반 삭제가 완료되었습니다.",
	})

}

// 수업 만들기
func AuthCreateClassroomController(ctx *gin.Context) {

	var (
		teacher_id          string = ctx.GetString("teacher_id")
		createclassroom_dto *dtos.AuthCreateClassRoomDto
		errorStatus         int
		err                 error
	)

	// 클라이언트 폼 파싱 하기
	if createclassroom_dto, err = services.AuthParseBodyService[dtos.AuthCreateClassRoomDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 데이터 만들고 저장하기
	if errorStatus, err = services.AuthCreateClassroomService(teacher_id, createclassroom_dto); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusCreated, gin.H{
		"message": "반이 생성되었습니다.",
	})
}

// 수업의 디테일 받아오기
func AuthGetClassroomDetailController(ctx *gin.Context) {

	var (
		classroomid_dto     *dtos.AuthClassIdDto
		classroomDetail_dto dtos.AuthClassDetailDto
		errorStatus         int
		err                 error
	)

	// 클라이언트 폼에서 디테일 가져오기
	if classroomid_dto, err = services.AuthParseBodyService[dtos.AuthClassIdDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 데이터 받아오기
	if errorStatus, err = services.AuthGetClassroomDetailService(classroomid_dto, &classroomDetail_dto); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, classroomDetail_dto)
}

// 유저의 정보 가져오기
func AuthGetProfileDataController(ctx *gin.Context) {
	var (
		payload            *dtos.Payload
		user_profile_datas dtos.AuthUserProfileDto
		errorStatus        int
		err                error
	)

	// payload 가져오기
	if payload, err = services.AuthParsePayloadService(ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 유저 프로필 데이터 가져오기
	if errorStatus, err = services.AuthGetProfileDataService(payload, &user_profile_datas); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, user_profile_datas)
}

// 유저 폰번호 수정하기
func AuthModifyPhoneController(ctx *gin.Context) {

	var (
		payload     *dtos.Payload
		user_phone  *dtos.AuthPhoneDto
		errorStatus int
		err         error
	)

	// payload 파싱하기
	if payload, err = services.AuthParsePayloadService(ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// body 파싱하기
	if user_phone, err = services.AuthParseBodyService[dtos.AuthPhoneDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 폰번호 수정
	if errorStatus, err = services.AuthModifyPhoneService(payload, user_phone); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"message": "폰번호 수정이 완료되었습니다.",
	})
}

// 비밀번호 수정
func AuthModifyPasswordController(ctx *gin.Context) {

	var (
		payload             *dtos.Payload
		user_password_datas *dtos.AuthModifyPasswordDto
		errorStatus         int
		err                 error
	)

	// payload 파싱
	if payload, err = services.AuthParsePayloadService(ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 클라이언트 폼 파싱
	if user_password_datas, err = services.AuthParseBodyService[dtos.AuthModifyPasswordDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 비밀번호 수정
	if errorStatus, err = services.AuthModifyPasswordService(payload, user_password_datas); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"message": "비밀번호가 수정되었습니다.",
	})
}

// 반이름 가져오기
func AuthGetClassroomNameController(ctx *gin.Context) {

	var (
		class_id_dto   *dtos.AuthClassIdDto
		class_name_dto dtos.AuthClassNameDto
		errorStatus    int
		err            error
	)

	// class_id 파싱하기
	if class_id_dto, err = services.AuthParseBodyService[dtos.AuthClassIdDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 반 이름 가져오기
	if errorStatus, err = services.AuthGetClassroomNameService(class_id_dto, &class_name_dto); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, class_name_dto)
}

// 프로필 이미지 업로드
func AuthUploadProfileImgController(ctx *gin.Context) {

	var (
		payload     *dtos.Payload
		errorStatus int
		err         error
	)

	// payload 파싱
	if payload, err = services.AuthParsePayloadService(ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 파일 저장
	if errorStatus, err = services.AuthUploadProfileImgService(ctx, payload); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"message": "프로필 이미지가 업로드 되었습니다.",
	})
}

// 게시판 생성
func AuthCreateNoticeController(ctx *gin.Context) {

	var (
		payload     *dtos.Payload
		errorStatus int
		err         error
	)

	// payload 파싱
	if payload, err = services.AuthParsePayloadService(ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 관리자 확인
	if err = services.AuthCheckTeacherService(payload); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusNotAcceptable)
		return
	}

	// 게시판 올리기
	if errorStatus, err = services.AuthCreateNoticeService(ctx, payload); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusCreated, gin.H{
		"message": "게시판이 생성되었습니다.",
	})
}

// 게시판 리스트 보기
func AuthGetNoticeListsController(ctx *gin.Context) {
	var (
		notice_list_data *dtos.NoticeListDto
		notice_lists     []dtos.NoticeListsDto
		notice_numbers   int
		errorStatus      int
		err              error
	)

	// body에 있는 데이터 파싱하기
	if notice_list_data, err = services.AuthParseBodyService[dtos.NoticeListDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 게시판 데이터 가져오기
	if errorStatus, err = services.AuthGetNoticeListsService(notice_list_data, &notice_lists, &notice_numbers); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"notice_lists":   notice_lists,
		"notice_numbers": notice_numbers,
	})
}

// 게시판 삭제하기
func AuthDeleteNoticeController(ctx *gin.Context) {

	var (
		payload     *dtos.Payload
		noticeIdDto *dtos.NoticeIdDto
		errorStatus int
		err         error
	)

	// payload 파싱하기
	if payload, err = services.AuthParsePayloadService(ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 유저 타입 파악하기
	if err = services.AuthCheckTeacherService(payload); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusNotAcceptable)
		return
	}

	// 클라이언트 데이터 읽기
	if noticeIdDto, err = services.AuthParseBodyService[dtos.NoticeIdDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 데이터 삭제
	if errorStatus, err = services.AuthDeleteNoticeService(noticeIdDto); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"message": "게시물을 삭제했습니다.",
	})
}

// 자료 생성
func AuthCreateMaterialController(ctx *gin.Context) {
	var (
		payload     *dtos.Payload
		errorStatus int
		err         error
	)

	// payload 파싱
	if payload, err = services.AuthParsePayloadService(ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 선생님 체크
	if err = services.AuthCheckTeacherService(payload); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusNotAcceptable)
		return
	}

	// 데이터 추가
	if errorStatus, err = services.AuthCreateMaterialService(ctx, payload); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusCreated, gin.H{
		"message": "파일이 저장 되었습니다",
	})

}

// 자료 리스트 가져오기
func AuthGetMaterialListController(ctx *gin.Context) {
	var (
		payload               *dtos.Payload
		materialListDto       *dtos.ClassIdVerMaterialIdDto
		materialListDatas     []dtos.MaterialListDto
		material_lists_length int
		errorStatus           int
		err                   error
	)

	// payload 가져오기
	if payload, err = services.AuthParsePayloadService(ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// classId 가져오기
	if materialListDto, err = services.AuthParseBodyService[dtos.ClassIdVerMaterialIdDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// material 데이터 가져오기
	if errorStatus, err = services.AuthGetMaterialListService(payload, materialListDto, &materialListDatas, &material_lists_length); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"material_datas":       materialListDatas,
		"material_list_length": material_lists_length,
	})

}

// 커스텀 파일 삭제
func AuthDeleteMaterialController(ctx *gin.Context) {
	var (
		materialIdDto *dtos.MaterialIdDto
		payload       *dtos.Payload
		errorStatus   int
		err           error
	)

	// payload 파싱
	if payload, err = services.AuthParsePayloadService(ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 선생님 계정 확인
	if err = services.AuthCheckTeacherService(payload); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusNotAcceptable)
		return
	}

	// 클라이언트 폼 파싱하기
	if materialIdDto, err = services.AuthParseBodyService[dtos.MaterialIdDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 데이터 삭제
	if errorStatus, err = services.AuthDeleteMaterialService(materialIdDto); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"message": "삭제 되었습니다.",
	})

}

// 타입 변경
func AuthMaterialShareController(ctx *gin.Context) {

	var (
		payload            *dtos.Payload
		materialShareDatas *dtos.MaterialShareDto
		errorStatus        int
		err                error
	)

	// payload 파싱
	if payload, err = services.AuthParsePayloadService(ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 선생님 확인
	if err = services.AuthCheckTeacherService(payload); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusNotAcceptable)
		return
	}

	// 클라이언트 폼 파싱
	if materialShareDatas, err = services.AuthParseBodyService[dtos.MaterialShareDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 데이터 타입 변경
	if errorStatus, err = services.AuthMaterialShareService(materialShareDatas); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"message": "타입을 변경했습니다",
	})
}

// 토픽과 챕터 내용리스트를 가져옴
func AuthEtcGetChapterAndTopicController(ctx *gin.Context) {
	var (
		classIdDto           *dtos.AuthClassIdDto
		chapterAndTopicDatas []dtos.ChapterTopicDto
		errorStatus          int
		err                  error
	)

	// 클라이언트에서 보낸 반 아이디 파싱
	if classIdDto, err = services.AuthParseBodyService[dtos.AuthClassIdDto](ctx); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(http.StatusBadRequest)
		return
	}

	// 데이터 파싱
	if errorStatus, err = services.AuthEtcGetChapterAndTopicService(classIdDto, &chapterAndTopicDatas); err != nil {
		fmt.Println(err.Error())
		ctx.AbortWithStatus(errorStatus)
		return
	}

	ctx.JSON(http.StatusOK, chapterAndTopicDatas)
}
