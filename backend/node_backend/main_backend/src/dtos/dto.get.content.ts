import { IsNotEmpty, IsString, MaxLength } from "class-validator";


export class GetContentDto {

  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  category : string

  @IsNotEmpty()
  @IsString()
  @MaxLength(50)
  subject_name : string
}