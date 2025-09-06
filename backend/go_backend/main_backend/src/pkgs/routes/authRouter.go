package routes

import (
	"github.com/gin-gonic/gin"
	"github.com/kimdwan/bnv_lite/src/middlewares"
	"github.com/kimdwan/bnv_lite/src/pkgs/controllers"
)

func AuthRouter(router *gin.Engine) {

	authrouter := router.Group("auth")

	authrouter.Use(middlewares.AuthJwtTokenMiddleware())

	// 쿠폰
	authcouponrouter := authrouter.Group("coupon")
	authcouponrouter.POST("check", controllers.AuthCheckCouponController)

	// 활성화 된 선생님만 가능한 서비스
	authteacherrouter := authrouter.Group("teacher")
	authteacherrouter.Use(middlewares.AuthCheckTeacherMiddleware())
	//// 수업
	authteacherclassroomrouter := authteacherrouter.Group("classroom")
	authteacherclassroomrouter.POST("find", controllers.AuthFindClassroomController)
	authteacherclassroomrouter.GET("findall", controllers.AuthFindClassroomsController)
	authteacherclassroomrouter.POST("delete", controllers.AuthDeleteClassroomController)
	authteacherclassroomrouter.POST("create", controllers.AuthCreateClassroomController)
	authteacherclassroomrouter.POST("detail", controllers.AuthGetClassroomDetailController)

	// 프로필 관리
	authprofilerouter := authrouter.Group("profile")
	authprofilerouter.GET("get", controllers.AuthGetProfileDataController)
	authprofilerouter.POST("modify/phone", controllers.AuthModifyPhoneController)
	authprofilerouter.POST("modify/password", controllers.AuthModifyPasswordController)

	// 게시판
	authnoticerouter := authrouter.Group("notice")
	authnoticerouter.POST("create", controllers.AuthCreateNoticeController)
	authnoticerouter.POST("list", controllers.AuthGetNoticeListsController)
	authnoticerouter.POST("delete", controllers.AuthDeleteNoticeController)

	// 자료
	authmaterialrouter := authrouter.Group("material")
	authmaterialrouter.POST("create", controllers.AuthCreateMaterialController)
	authmaterialrouter.POST("get", controllers.AuthGetMaterialListController)
	authmaterialrouter.POST("delete", controllers.AuthDeleteMaterialController)
	authmaterialrouter.POST("change", controllers.AuthMaterialShareController)

	// 여러가지 기능
	authetcrouter := authrouter.Group("etc")
	authetcrouter.POST("get/chapterandtopics", controllers.AuthEtcGetChapterAndTopicController)

	// 유저 관리
	authrouter.GET("logout", controllers.AuthLogoutController)
	authrouter.GET("getemail", controllers.AuthGetEmailController)
	authrouter.GET("getusername", controllers.AuthGetUserNameController)
	authrouter.GET("getprofile", controllers.AuthGetUserProfileController)
	authrouter.POST("classname", controllers.AuthGetClassroomNameController)
	authrouter.POST("uploadprofile", controllers.AuthUploadProfileImgController)
}
