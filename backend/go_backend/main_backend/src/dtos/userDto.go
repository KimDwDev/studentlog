package dtos

// 추후 관리자 업데이트
type UserSignUpdto struct {
	Email             string `json:"email" validate:"required,email"`
	Password          string `json:"password" validate:"required,min=4,max=16"`
	User_type         string `json:"user_type" validate:"required,oneof=STUDENT TEACHER"`
	User_name         string `json:"user_name" validate:"required,max=30"`
	User_term_agree_3 bool   `json:"user_term_agree_3"`
	User_birthday     string `json:"user_birthday" validate:"required,datetime=2006-01-02"`
}

type UserLoginDto struct {
	Email     string `json:"email" validate:"required,email"`
	Password  string `json:"password" validate:"required,min=4,max=16"`
	User_type string `json:"user_type" validate:"required,oneof=STUDENT TEACHER"`
}
