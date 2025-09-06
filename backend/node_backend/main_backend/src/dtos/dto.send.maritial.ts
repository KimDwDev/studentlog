import { IsNotEmpty, IsString, IsUUID, MaxLength } from "class-validator";


export class SendMartialDto {

  @IsNotEmpty()
  @IsUUID()
  category_id : string

  @IsNotEmpty()
  @IsString()
  @MaxLength(60)
  topic_name : string
}