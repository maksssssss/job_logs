import { Button, toast, type UseOverlayStateReturn } from '@heroui/react'
import { useDeleteWorkEntryMutation } from '../api/workEntriesApi'
import { ModalShell } from './ui/ModalShell'
import type { WorkEntry } from '../types/work-entry'

interface Props {
  state: UseOverlayStateReturn
  entry?: WorkEntry
}

export function ConfirmDeleteModal({ state, entry }: Props) {
  const [deleteEntry, { isLoading }] = useDeleteWorkEntryMutation()

  const onConfirm = async () => {
    if (!entry) return
    try {
      await deleteEntry(entry.id).unwrap()
      toast.success('Запись удалена')
      state.close()
    } catch {
      toast.danger('Не удалось удалить запись')
    }
  }

  return (
    <ModalShell
      state={state}
      title="Удалить запись?"
      size="sm"
      footer={
        <>
          <Button
            variant="ghost"
            onPress={() => state.close()}
            isDisabled={isLoading}
          >
            Отмена
          </Button>
          <Button
            variant="danger"
            onPress={onConfirm}
            isDisabled={isLoading}
          >
            Удалить
          </Button>
        </>
      }
    >
      <p className="text-sm text-default-600">
        Запись от{' '}
        <span className="font-medium text-foreground">
          {entry?.performedAt}
        </span>{' '}
        ({entry?.workType?.name}) будет удалена без возможности восстановления.
      </p>
    </ModalShell>
  )
}
