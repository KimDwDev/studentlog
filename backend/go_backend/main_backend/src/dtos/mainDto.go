package dtos

import "github.com/google/uuid"

type Sub struct {
	Email     string `json:"email"`
	User_type string `json:"user_type"`
}

type Payload struct {
	User_id uuid.UUID `json:"user_id"`
	Sub     Sub       `json:"sub"`
}

// 사진 관련
type PictureDto struct {
	Picture_base64 string `json:"picture_base64"`
	Picture_type   string `json:"picture_type"`
}
