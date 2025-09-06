import { IsNotEmpty, IsString, IsUUID, Max, MaxLength, Min } from "class-validator";


export class CreateContentDto {
  
  @IsNotEmpty()
  @IsUUID()
  category_id : string

  @IsNotEmpty()
  @IsString()
  @MaxLength(60)
  subject : string

  @IsNotEmpty()
  @IsString()
  @MaxLength(60)
  chapter : string

  @IsNotEmpty()
  @IsString()
  @MaxLength(60)
  topic : string

  @IsNotEmpty()
  @IsString()
  content : string

  @IsNotEmpty()
  @Min(1)
  chapter_number : number

  @IsNotEmpty()
  @Min(1)
  topic_number : number

  @IsNotEmpty()
  @IsString()
  file_path : string
}