import { IsNotEmpty, IsUUID } from "class-validator";


export class ContentIdDto {

  @IsNotEmpty()
  @IsUUID()
  content_id : string
}