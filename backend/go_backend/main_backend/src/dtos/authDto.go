package dtos

import (
	"errors"
	"os"
	"sort"
	"strings"

	"github.com/google/uuid"
)

// 쿠폰 번호
type CouponCodeDto struct {
	Coupon_code string `json:"coupon_code" validate:"required"`
}

// 수업 관련
type AuthClassNameDto struct {
	Class_name string `json:"class_name" validate:"omitempty,max=60"`
}

type AuthClassIntroduceDto struct {
	Class_id        uuid.UUID `json:"class_id"`
	Class_name      string    `json:"class_name"`
	Class_introduce string    `json:"class_introduce"`
	Category        string    `json:"category"`
	Subject_name    string    `json:"subject_name"`
	Chapter_number  int       `json:"chapter_number"`
	Topic_number    int       `json:"topic_number"`
	Student_number  int       `json:"student_number"`
}

type AuthClassIdDto struct {
	Class_id uuid.UUID `json:"class_id" validate:"required,uuid"`
}

type AuthCreateClassRoomDto struct {
	Class_name      string    `json:"class_name" validate:"required,max=60"`
	Class_introduce string    `json:"class_introduce" validate:"required,max=150"`
	Category_id     uuid.UUID `json:"category" validate:"required,uuid"`
	Subject_name    string    `json:"subject_name" validate:"required,max=50"`
	Grade           int       `json:"grade" validate:"required,min=1,max=3"`
	Class_number    int       `json:"class_number" validate:"required,min=1"`
	Student_numbers int       `json:"student_numbers" validate:"required,min=1"`
}

type AuthClassDetailDto struct {
	Class_name   string `json:"class_name"`
	Category     string `json:"category"`
	Subject_name string `json:"subject_name"`
}

type AuthCreateClassRoomChapterAndTopicNumberDto struct {
	Category       string `json:"category"`
	Chapter_number int    `json:"chapter_number"`
	Topic_number   int    `json:"topic_number"`
}

type AuthCreateClassRoomFileDto struct {
	File_path      string    `json:"file_path"`
	File_type      string    `json:"file_type"`
	Content_id     uuid.UUID `json:"content_id"`
	Topic_name     string    `json:"topic_name"`
	Material_title string    `json:"material_title"`
}

// 프로필 관련
type AuthUserProfileDto struct {
	User_email    string `json:"user_email"`
	User_name     string `json:"user_name"`
	User_birthday string `json:"user_birthday"`
	User_phone    string `json:"user_phone,omitempty"`
}

// 폰번호 수정
type AuthPhoneDto struct {
	User_phone string `json:"user_phone" validate:"required,min=11,max=11"`
}

// 비밀번호 수정
type AuthModifyPasswordDto struct {
	Origin_password string `json:"origin_password" validate:"required,min=4,max=16"`
	New_password    string `json:"new_password" validate:"required,min=4,max=16"`
}

// 게시판 에서 필요한 요소
type NoticeCreateDto struct {
	Class_id       uuid.UUID `json:"class_id" validate:"required,uuid"`
	Notice_id      uuid.UUID `json:"notice_id" validate:"required,uuid"`
	Notice_title   string    `json:"notice_title" validate:"required,max=70"`
	Notice_comment string    `json:"notice_comment" validate:"required,max=1500"`
}

type NoticeListDto struct {
	Class_id      uuid.UUID `json:"class_id" validate:"required,uuid"`
	Notice_number int       `json:"notice_number" validate:"required,number,min=1"`
}

type NoticeListsDto struct {
	Notice_number  int       `json:"notice_number"`
	Notice_id      uuid.UUID `json:"notice_id"`
	Notice_title   string    `json:"notice_title"`
	Notice_comment string    `json:"notice_comment"`
}

type NoticeIdDto struct {
	Notice_id uuid.UUID `json:"notice_id" validate:"required,uuid"`
}

// 자료 만들기
type MaterialCreateDto struct {
	Class_id       uuid.UUID `json:"class_id" validate:"required,uuid"`
	Material_id    uuid.UUID `json:"material_id" validate:"required,uuid"`
	Material_title string    `json:"material_title" validate:"required,max=80"`
	File_path      string    `json:"file_path" validate:"required,max=80"`
	File_type      string    `json:"file_type" validate:"required,max=80"`
	Content_id     uuid.UUID `json:"content_id" validate:"required,uuid"`
	Topic_name     string    `json:"topic_name" validate:"required,max=80"`
	Teacher_name   string    `json:"teacher_name" validate:"required,max=80"`
}

// 자료 스트럭트
type MaterialList interface {
	CheckType() error
}

type MaterialListDto struct {
	Material_id    uuid.UUID `json:"material_id"`
	Material_title string    `json:"material_title"`
	Material_type  string    `json:"material_type"`
	Topic_name     string    `json:"topic_name"`
	Status         string    `json:"status"`
}

func (m MaterialListDto) CheckType() error {
	var (
		system_type_lists []string = strings.Split(os.Getenv("DATABASE_MATERIAL_TYPE"), ",")
		isAllowedType     bool     = false
	)

	for _, system_type := range system_type_lists {
		if m.Material_type == system_type {
			isAllowedType = true
			break
		}
	}

	if !isAllowedType {
		return errors.New("타입을 다시 확인해주세요")
	}

	return nil
}

// 자료 가져오는 스트럭트
type ClassIdVerMaterialIdDto struct {
	Class_id        uuid.UUID `json:"class_id" validate:"required,uuid"`
	Material_number int       `json:"material_number" validate:"required,number,min=1"`
}

type MaterialIdDto struct {
	Material_id uuid.UUID `json:"material_id" validate:"required,uuid"`
}

// 자료의 공유 비공유를 확인하는 로직

type MaterialShareDto struct {
	Material_id   uuid.UUID `json:"material_id" validate:"required,uuid"`
	Material_type string    `json:"material_type" validate:"required,oneof=공유 비공유"`
}

// 토픽과 챕터 내용 가져오기
type ChapterTopicDto struct {
	Chapter_name   string      `json:"chapter_name"`
	Chapter_number int         `json:"chapter_number"`
	Topics         []TopicsDto `json:"topics"`
}

type TopicsDto struct {
	Topic_name   string    `json:"topic_name"`
	Topic_number int       `json:"topic_number"`
	Content_id   uuid.UUID `json:"content_id"`
}

type ChapterAndTopic interface {
	SortTopicData()
}

// SortTopicData 메서드: Topics 슬라이스를 내림차순으로 정렬
func (c *ChapterTopicDto) SortTopicData() {
	sort.Slice(c.Topics, func(m, n int) bool {
		// Topic_number 기준으로 내림차순 정렬
		return c.Topics[m].Topic_number < c.Topics[n].Topic_number
	})
}
