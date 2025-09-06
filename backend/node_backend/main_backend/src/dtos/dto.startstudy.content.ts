import { IsNotEmpty, IsString } from "class-validator"


export class StartStudyContent {

  @IsNotEmpty()
  @IsString()
  category : string

  @IsNotEmpty()
  @IsString()
  subject : string

  @IsNotEmpty()
  @IsString()
  file_path : string

}