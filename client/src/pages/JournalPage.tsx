import { useState } from 'react'
import { Button, useOverlayState } from '@heroui/react'
import type { SortDescriptor } from 'react-aria-components'
import { FiltersBar } from '../components/FiltersBar'
import { WorkEntriesTable } from '../components/WorkEntriesTable'
import { WorkEntryFormModal } from '../components/WorkEntryFormModal'
import { ConfirmDeleteModal } from '../components/ConfirmDeleteModal'
import { WorkTypesManagerModal } from '../components/WorkTypesManagerModal'
import { useGetWorkEntriesQuery } from '../api/workEntriesApi'
import type {
  SortOrder,
  WorkEntry,
  WorkEntryQuery,
  WorkEntrySortField,
} from '../types/work-entry'

export function JournalPage() {
  const [filters, setFilters] = useState<WorkEntryQuery>({
    sortBy: 'performedAt',
    order: 'DESC',
  })
  const { data: entries = [], isFetching } = useGetWorkEntriesQuery(filters)

  const formState = useOverlayState()
  const deleteState = useOverlayState()
  const workTypesState = useOverlayState()
  const [editing, setEditing] = useState<WorkEntry | undefined>(undefined)
  const [pendingDelete, setPendingDelete] = useState<WorkEntry | undefined>(
    undefined,
  )

  const handleSortChange = (descriptor: SortDescriptor) => {
    setFilters((prev) => ({
      ...prev,
      sortBy: (descriptor.column as WorkEntrySortField) ?? 'performedAt',
      order: (descriptor.direction === 'ascending' ? 'ASC' : 'DESC') as SortOrder,
    }))
  }

  const openCreate = () => {
    setEditing(undefined)
    formState.open()
  }

  const openEdit = (entry: WorkEntry) => {
    setEditing(entry)
    formState.open()
  }

  const openDelete = (entry: WorkEntry) => {
    setPendingDelete(entry)
    deleteState.open()
  }

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 p-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            Журнал работ
          </h1>
          <p className="text-sm text-default-500">
            Учёт выполненных работ на строительном объекте
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" onPress={() => workTypesState.open()}>
            Справочник видов работ
          </Button>
          <Button variant="primary" onPress={openCreate}>
            Добавить запись
          </Button>
        </div>
      </header>

      <FiltersBar filters={filters} onChange={setFilters} />

      <WorkEntriesTable
        entries={entries}
        isLoading={isFetching}
        query={filters}
        onSortChange={handleSortChange}
        onEdit={openEdit}
        onDelete={openDelete}
      />

      <WorkEntryFormModal state={formState} entry={editing} />
      <ConfirmDeleteModal state={deleteState} entry={pendingDelete} />
      <WorkTypesManagerModal state={workTypesState} />
    </div>
  )
}
