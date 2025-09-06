package dtos

import "github.com/google/uuid"

type WebsocketComputerNumberDto struct {
	Computer_number uuid.UUID `json:"computer_number" validate:"required,uuid"`
}
