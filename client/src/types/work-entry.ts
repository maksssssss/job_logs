import type { WorkType } from './work-type'

export interface WorkEntry {
  id: string
  performedAt: string
  workTypeId: string
  workType: WorkType
  volume: number
  executorFullName: string
  createdAt: string
  updatedAt: string
}

export type WorkEntrySortField = 'performedAt' | 'createdAt'
export type SortOrder = 'ASC' | 'DESC'

export interface WorkEntryQuery {
  dateFrom?: string
  dateTo?: string
  workTypeId?: string
  sortBy?: WorkEntrySortField
  order?: SortOrder
}

export interface CreateWorkEntryDto {
  performedAt: string
  workTypeId: string
  volume: number
  executorFullName: string
}

export type UpdateWorkEntryDto = Partial<CreateWorkEntryDto>
