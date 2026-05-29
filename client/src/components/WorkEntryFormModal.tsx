import { useEffect } from 'react'
import { Controller, useForm, type SubmitHandler } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Button,
  toast,
  useOverlayState,
  type UseOverlayStateReturn,
} from '@heroui/react'
import {
  workEntrySchema,
  type WorkEntryFormValues,
} from '../schemas/workEntry.schema'
import {
  useCreateWorkEntryMutation,
  useUpdateWorkEntryMutation,
} from '../api/workEntriesApi'
import { useGetWorkTypesQuery } from '../api/workTypesApi'
import { WorkTypeSelect } from './WorkTypeSelect'
import { ModalShell } from './ui/ModalShell'
import { TextField } from './ui/TextField'
import { NumberField } from './ui/NumberField'
import type { WorkEntry } from '../types/work-entry'

interface Props {
  state: UseOverlayStateReturn
  entry?: WorkEntry
}

const emptyDefaults: WorkEntryFormValues = {
  performedAt: new Date().toISOString().slice(0, 10),
  workTypeId: '',
  volume: 0,
  executorFullName: '',
}

export function WorkEntryFormModal({ state, entry }: Props) {
  const isEdit = Boolean(entry)
  const { data: workTypes = [] } = useGetWorkTypesQuery()
  const [createEntry, createState] = useCreateWorkEntryMutation()
  const [updateEntry, updateState] = useUpdateWorkEntryMutation()

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isValid },
  } = useForm<WorkEntryFormValues>({
    resolver: zodResolver(workEntrySchema),
    mode: 'onChange',
    defaultValues: emptyDefaults,
  })

  useEffect(() => {
    if (!state.isOpen) return
    reset(
      entry
        ? {
            performedAt: entry.performedAt,
            workTypeId: entry.workTypeId,
            volume: Number(entry.volume),
            executorFullName: entry.executorFullName,
          }
        : emptyDefaults,
    )
  }, [state.isOpen, entry, reset])

  const selectedWorkTypeId = watch('workTypeId')
  const selectedUnit =
    workTypes.find((wt) => wt.id === selectedWorkTypeId)?.unit ?? ''

  const onSubmit: SubmitHandler<WorkEntryFormValues> = async (values) => {
    try {
      if (isEdit && entry) {
        await updateEntry({ id: entry.id, patch: values }).unwrap()
        toast.success('Запись обновлена')
      } else {
        await createEntry(values).unwrap()
        toast.success('Запись добавлена')
      }
      state.close()
    } catch (err) {
      const message =
        typeof err === 'object' && err && 'data' in err
          ? JSON.stringify((err as { data: unknown }).data)
          : 'Не удалось сохранить запись'
      toast.danger(message)
    }
  }

  const isSubmitting = createState.isLoading || updateState.isLoading

  return (
    <ModalShell
      state={state}
      title={isEdit ? 'Редактировать запись' : 'Добавить запись'}
      size="lg"

      footer={
        <>
          <Button
            variant="ghost"
            onPress={() => state.close()}
            isDisabled={isSubmitting}
          >
            Отмена
          </Button>
          <Button
            variant="primary"
            type="submit"
            form="work-entry-form"
            isDisabled={!isValid || isSubmitting}
          >
            {isEdit ? 'Сохранить' : 'Создать'}
          </Button>
        </>
      }
    >
      <form
        id="work-entry-form"
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-4"
      >
        <Controller
          control={control}
          name="performedAt"
          render={({ field }) => (
            <TextField
              label="Дата выполнения"
              type="date"
              isRequired
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              name={field.name}
              isInvalid={Boolean(errors.performedAt)}
              errorMessage={errors.performedAt?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="workTypeId"
          render={({ field }) => (
            <WorkTypeSelect
              value={field.value}
              onChange={(id) => field.onChange(id ?? '')}
              isRequired
              isInvalid={Boolean(errors.workTypeId)}
              errorMessage={errors.workTypeId?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="volume"
          render={({ field }) => (
            <NumberField
              label={selectedUnit ? `Объём (${selectedUnit})` : 'Объём'}
              className="w-full"
              value={Number(field.value) || 0}
              onChange={(value) =>
                field.onChange(Number.isNaN(value) ? 0 : value)
              }
              minValue={0}
              step={0.001}
              isRequired
              isInvalid={Boolean(errors.volume)}
              errorMessage={errors.volume?.message}
            />
          )}
        />
        <Controller
          control={control}
          name="executorFullName"
          render={({ field }) => (
            <TextField
              label="ФИО исполнителя"
              placeholder="Иванов Иван Иванович"
              isRequired
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              name={field.name}
              isInvalid={Boolean(errors.executorFullName)}
              errorMessage={errors.executorFullName?.message}
            />
          )}
        />
      </form>
    </ModalShell>
  )
}

export { useOverlayState }
