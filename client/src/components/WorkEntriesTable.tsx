import { useMemo } from 'react'
import { Button, Table } from '@heroui/react'
import type { SortDescriptor } from 'react-aria-components'
import type { WorkEntry, WorkEntryQuery } from '../types/work-entry'

interface Props {
  entries: WorkEntry[]
  isLoading: boolean
  query: WorkEntryQuery
  onSortChange: (descriptor: SortDescriptor) => void
  onEdit: (entry: WorkEntry) => void
  onDelete: (entry: WorkEntry) => void
}

export function WorkEntriesTable({
  entries,
  isLoading,
  query,
  onSortChange,
  onEdit,
  onDelete,
}: Props) {
  const sortDescriptor: SortDescriptor = useMemo(
    () => ({
      column: query.sortBy ?? 'performedAt',
      direction: query.order === 'ASC' ? 'ascending' : 'descending',
    }),
    [query.sortBy, query.order],
  )

  return (
    <Table aria-label="Журнал работ" className="w-full">
      <Table.ScrollContainer>
        <Table.Content
          sortDescriptor={sortDescriptor}
          onSortChange={onSortChange}
        >
          <Table.Header>
            <Table.Column id="performedAt" isRowHeader allowsSorting>
              Дата
            </Table.Column>
            <Table.Column id="workType">Вид работ</Table.Column>
            <Table.Column id="volume">Объём</Table.Column>
            <Table.Column id="executorFullName">Исполнитель</Table.Column>
            <Table.Column id="actions">Действия</Table.Column>
          </Table.Header>
          <Table.Body
            items={entries}
            renderEmptyState={() => (
              <div className="py-6 text-center text-sm text-default-500">
                {isLoading
                  ? 'Загрузка…'
                  : 'Записей пока нет — добавьте первую'}
              </div>
            )}
          >
            {(entry) => (
              <Table.Row id={entry.id}>
                <Table.Cell>{entry.performedAt}</Table.Cell>
                <Table.Cell>{entry.workType?.name ?? '—'}</Table.Cell>
                <Table.Cell>
                  {Number(entry.volume).toLocaleString('ru-RU', {
                    maximumFractionDigits: 3,
                  })}{' '}
                  {entry.workType?.unit ?? ''}
                </Table.Cell>
                <Table.Cell>{entry.executorFullName}</Table.Cell>
                <Table.Cell>
                  <div className="flex justify-end gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onPress={() => onEdit(entry)}
                    >
                      Редактировать
                    </Button>
                    <Button
                      size="sm"
                      variant="danger-soft"
                      onPress={() => onDelete(entry)}
                    >
                      Удалить
                    </Button>
                  </div>
                </Table.Cell>
              </Table.Row>
            )}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  )
}
