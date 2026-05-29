import { Type } from 'class-transformer'
import {
  IsDateString,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Min,
} from 'class-validator'

export class UpdateWorkEntryDto {
  @IsOptional()
  @IsDateString()
  performedAt?: string

  @IsOptional()
  @IsUUID()
  workTypeId?: string

  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 3 })
  @Min(0)
  @Type(() => Number)
  volume?: number

  @IsOptional()
  @IsString()
  @Length(2, 200)
  executorFullName?: string
}
