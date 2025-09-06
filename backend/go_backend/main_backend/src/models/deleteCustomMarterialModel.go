package models

import (
	"github.com/google/uuid"
	"gorm.io/gorm"
)

type DeleteCustomMaterial struct {
	gorm.Model
	Custom_material_id uuid.UUID `gorm:"type:uuid;not null;"`
	Personalized_id    uuid.UUID `gorm:"type:uuid;not null;"`
	File_path          string    `gorm:"type:varchar(255);not null;"`
	File_type          string    `gorm:"type:varchar(255);not null;"`
	Download_counts    int       `gorm:"type:int;not null;"`
	Material_type      string    `gorm:"type:varchar(30);not null;"`
	Material_title     string    `gorm:"type:varchar(255);not null;"`
}

func (DeleteCustomMaterial) TableName() string {
	return "BNVL_DELETE_CUSMATERIAL_TB"
}
