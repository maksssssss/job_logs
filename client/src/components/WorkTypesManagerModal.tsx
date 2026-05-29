import { useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Button,
  Table,
  toast,
  type UseOverlayStateReturn,
} from '@heroui/react'
import {
  useCreateWorkTypeMutation,
  useDeleteWorkTypeMutation,
  useGetWorkTypesQuery,
  useUpdateWorkTypeMutation,
} from '../api/workTypesApi'
import {
  workTypeSchema,
  type WorkTypeFormValues,
} from '../schemas/workType.schema'
import { ModalShell } from './ui/ModalShell'
import { TextField } from './ui/TextField'
import type { WorkType } from '../types/work-type'

interface Props {
  state: UseOverlayStateReturn
}

const emptyDefaults: WorkTypeFormValues = { name: '', unit: '' }

function extractApiMessage(err: unknown): string | undefined {
  if (typeof err !== 'object' || !err || !('data' in err)) return undefined
  const data = (err as { data: unknown }).data
  if (typeof data !== 'object' || !data) return undefined
  const message = (data as { message?: unknown }).message
  if (typeof message === 'string') return message
  if (Array.isArray(message)) return message.join(', ')
  return undefined
}

export function WorkTypesManagerModal({ state }: Props) {
  const { data: workTypes = [], isFetching } = useGetWorkTypesQuery()
  const [createWorkType, createState] = useCreateWorkTypeMutation()
  const [updateWorkType, updateState] = useUpdateWorkTypeMutation()
  const [deleteWorkType] = useDeleteWorkTypeMutation()

  const [editingId, setEditingId] = useState<string | null>(null)

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<WorkTypeFormValues>({
    resolver: zodResolver(workTypeSchema),
    mode: 'onChange',
    defaultValues: emptyDefaults,
  })

  const startEdit = (wt: WorkType) => {
    setEditingId(wt.id)
    reset({ name: wt.name, unit: wt.unit })
  }

  const cancelEdit = () => {
    setEditingId(null)
    reset(emptyDefaults)
  }

  const onSubmit = handleSubmit(async (values) => {
    try {
      if (editingId) {
        await updateWorkType({ id: editingId, patch: values }).unwrap()
        toast.success('Вид работ обновлён')
      } else {
        await createWorkType(values).unwrap()
        toast.success('Вид работ добавлен')
      }
      cancelEdit()
    } catch (err) {
      toast.danger(extractApiMessage(err) ?? 'Не удалось сохранить вид работ')
    }
  })

  const onDelete = async (wt: WorkType) => {
    try {
      await deleteWorkType(wt.id).unwrap()
      toast.success('Вид работ удалён')
    } catch (err) {
      toast.danger(extractApiMessage(err) ?? 'Не удалось удалить вид работ')
    }
  }

  const isSubmitting = createState.isLoading || updateState.isLoading

  return (
    <ModalShell
      state={state}
      title="Справочник видов работ"
      size="lg"
      footer={
        <Button variant="ghost" onPress={() => state.close()}>
          Закрыть
        </Button>
      }
    >
      <div className="flex flex-col gap-6">
        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          <Controller
            control={control}
            name="name"
            render={({ field }) => (
              <TextField
                label="Название"
                placeholder="Например: Малярные работы"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                name={field.name}
                isInvalid={Boolean(errors.name)}
                errorMessage={errors.name?.message}
                isRequired
              />
            )}
          />
          <Controller
            control={control}
            name="unit"
            render={({ field }) => (
              <TextField
                label="Ед. изм."
                placeholder="м², м³, шт"
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
                name={field.name}
                isInvalid={Boolean(errors.unit)}
                errorMessage={errors.unit?.message}
                isRequired
              />
            )}
          />
          <div className="flex gap-2 pt-1">
            <Button
              variant="primary"
              type="submit"
              isDisabled={!isValid || isSubmitting}
            >
              {editingId ? 'Сохранить' : 'Добавить'}
            </Button>
            {editingId ? (
              <Button
                variant="ghost"
                onPress={cancelEdit}
                isDisabled={isSubmitting}
              >
                Отмена
              </Button>
            ) : null}
          </div>
        </form>

        <Table aria-label="Виды работ" className="w-full">
          <Table.ScrollContainer>
            <Table.Content>
              <Table.Header>
                <Table.Column id="name" isRowHeader>
                  Название
                </Table.Column>
                <Table.Column id="unit">Ед. изм.</Table.Column>
                <Table.Column id="actions">Действия</Table.Column>
              </Table.Header>
              <Table.Body
                items={workTypes}
                renderEmptyState={() => (
                  <div className="py-6 text-center text-sm text-default-500">
                    {isFetching ? 'Загрузка…' : 'Справочник пуст'}
                  </div>
                )}
              >
                {(wt) => (
                  <Table.Row id={wt.id}>
                    <Table.Cell>{wt.name}</Table.Cell>
                    <Table.Cell>{wt.unit}</Table.Cell>
                    <Table.Cell>
                      <div className="flex justify-end gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onPress={() => startEdit(wt)}
                        >
                          Редактировать
                        </Button>
                        <Button
                          size="sm"
                          variant="danger-soft"
                          onPress={() => onDelete(wt)}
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
      </div>
    </ModalShell>
  )
}
