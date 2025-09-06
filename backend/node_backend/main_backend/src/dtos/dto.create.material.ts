import { IsEnum, IsNotEmpty, IsString, IsUUID, MaxLength } from "class-validator";


enum AccessLevel {
  ADMIN = "ADMIN",
  ALL = "ALL"
}

export class CreateMaterial {

  @IsNotEmpty()
  @IsUUID()
  content_id : string

  @IsNotEmpty()
  @IsString()
  @MaxLength(60)
  file_path : string

  @IsNotEmpty()
  @IsString()
  @MaxLength(60)
  material_title : string

  @IsNotEmpty()
  @IsEnum(AccessLevel)
  access_level : AccessLevel
}