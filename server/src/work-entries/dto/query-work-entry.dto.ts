import { IsDateString, IsIn, IsOptional, IsUUID } from 'class-validator'

export class QueryWorkEntryDto {
  @IsOptional()
  @IsDateString()
  dateFrom?: string

  @IsOptional()
  @IsDateString()
  dateTo?: string

  @IsOptional()
  @IsUUID()
  workTypeId?: string

  @IsOptional()
  @IsIn(['performedAt', 'createdAt'])
  sortBy?: 'performedAt' | 'createdAt' = 'performedAt'

  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  order?: 'ASC' | 'DESC' = 'DESC'
}
