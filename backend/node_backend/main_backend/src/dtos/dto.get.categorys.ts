import { Type } from "class-transformer";
import { IsNotEmpty, IsString, IsUUID, Max, MaxLength } from "class-validator";


export class GetSubjectNameDto {

  @IsNotEmpty()
  @IsString()
  @Max(60)
  subject_name : string
}

export class GetCategoryDto {

  @IsNotEmpty()
  @IsUUID()
  category_id : string


  @IsNotEmpty()
  @IsString()
  @MaxLength(60)
  category : string

  @IsNotEmpty()
  @Type(() => GetSubjectNameDto)
  subjects : GetSubjectNameDto[]
}