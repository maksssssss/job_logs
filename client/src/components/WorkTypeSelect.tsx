import { useMemo, type ReactNode } from 'react'
import { useGetWorkTypesQuery } from '../api/workTypesApi'
import { SelectField, type SelectOption } from './ui/SelectField'

interface Props {
  label?: ReactNode
  placeholder?: string
  value?: string
  onChange?: (id: string | undefined) => void
  isInvalid?: boolean
  errorMessage?: ReactNode
  isRequired?: boolean
  className?: string
}

export function WorkTypeSelect({
  label = 'Вид работ',
  placeholder = 'Выберите вид работ',
  value,
  onChange,
  isInvalid,
  errorMessage,
  isRequired,
  className,
}: Props) {
  const { data: workTypes = [], isLoading } = useGetWorkTypesQuery()

  const options = useMemo<SelectOption[]>(
    () =>
      workTypes.map((wt) => ({ id: wt.id, label: `${wt.name} (${wt.unit})` })),
    [workTypes],
  )

  return (
    <div className={className}>
      <SelectField
        label={label}
        placeholder={placeholder}
        options={options}
        value={value}
        onChange={onChange}
        isDisabled={isLoading}
        isInvalid={isInvalid}
        errorMessage={errorMessage}
        isRequired={isRequired}
      />
    </div>
  )
}
