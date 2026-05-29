import { IsOptional, IsString, Length } from 'class-validator'

export class UpdateWorkTypeDto {
  @IsOptional()
  @IsString()
  @Length(2, 100)
  name?: string

  @IsOptional()
  @IsString()
  @Length(1, 20)
  unit?: string
}
