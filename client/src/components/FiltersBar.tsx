import { Button } from '@heroui/react'
import { WorkTypeSelect } from './WorkTypeSelect'
import { TextField } from './ui/TextField'
import type { WorkEntryQuery } from '../types/work-entry'

interface Props {
  filters: WorkEntryQuery
  onChange: (next: WorkEntryQuery) => void
}

export function FiltersBar({ filters, onChange }: Props) {
  const hasActiveFilters = Boolean(
    filters.dateFrom || filters.dateTo || filters.workTypeId,
  )

  return (
    <div className="flex flex-wrap items-end gap-4 rounded-lg bg-surface p-4 shadow">
      <TextField
        label="С даты"
        type="date"
        value={filters.dateFrom ?? ''}
        onChange={(value) =>
          onChange({ ...filters, dateFrom: value || undefined })
        }
        className="w-48"
      />
      <TextField
        label="По дату"
        type="date"
        value={filters.dateTo ?? ''}
        onChange={(value) =>
          onChange({ ...filters, dateTo: value || undefined })
        }
        className="w-48"
      />
      <WorkTypeSelect
        label="Фильтр по виду работ"
        placeholder="Все виды работ"
        value={filters.workTypeId}
        onChange={(workTypeId) => onChange({ ...filters, workTypeId })}
        className="w-72"
      />
      <Button
        variant="ghost"
        isDisabled={!hasActiveFilters}
        onPress={() =>
          onChange({ sortBy: filters.sortBy, order: filters.order })
        }
      >
        Сбросить
      </Button>
    </div>
  )
}
