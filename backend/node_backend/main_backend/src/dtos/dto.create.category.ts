import { IsNotEmpty, IsString, MaxLength } from "class-validator";


export class CreateCategory {

  @IsNotEmpty()
  @IsString()
  @MaxLength(60)
  category : string

}