import { Type } from 'class-transformer'
import {
  IsDateString,
  IsNumber,
  IsString,
  IsUUID,
  Length,
  Min,
} from 'class-validator'

export class CreateWorkEntryDto {
  @IsDateString()
  performedAt: string

  @IsUUID()
  workTypeId: string

  @IsNumber({ maxDecimalPlaces: 3 })
  @Min(0)
  @Type(() => Number)
  volume: number

  @IsString()
  @Length(2, 200)
  executorFullName: string
}
