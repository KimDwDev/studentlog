import { Type } from "class-transformer"
import { IsArray, IsNotEmpty, IsNumber, IsString, IsUUID, Min, ValidateNested } from "class-validator"


export class MainTopicDto {
  
  @IsNotEmpty()
  @IsString()
  topic : string

  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  topic_number : number

}

export class MainContentDto {

  @IsNotEmpty()
  @IsUUID()
  content_id : string
   
  @IsNotEmpty()
  @IsString()
  chapter : string

  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  chapter_number : number

  @IsNotEmpty()
  @IsArray()
  @ValidateNested({ each : true })
  @Type(() => MainTopicDto)
  topics : MainTopicDto[]

}