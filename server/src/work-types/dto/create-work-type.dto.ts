import { IsString, Length } from 'class-validator'

export class CreateWorkTypeDto {
  @IsString()
  @Length(2, 100)
  name: string

  @IsString()
  @Length(1, 20)
  unit: string
}
