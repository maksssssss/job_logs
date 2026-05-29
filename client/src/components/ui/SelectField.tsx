import type { ReactNode } from 'react'
import {
  Description,
  FieldError,
  Label,
  ListBox,
  ListBoxItem,
  Select as HeroSelect,
  type SelectProps as HeroSelectProps,
} from '@heroui/react'

export interface SelectOption {
  id: string
  label: string
}

interface Props
  extends Omit<
    HeroSelectProps<SelectOption, 'single'>,
    'children' | 'items' | 'onChange' | 'selectedKey' | 'onSelectionChange'
  > {
  label?: ReactNode
  description?: ReactNode
  errorMessage?: ReactNode
  placeholder?: string
  options: SelectOption[]
  value?: string
  onChange?: (id: string | undefined) => void
}

export function SelectField({
  label,
  description,
  errorMessage,
  placeholder = 'Выберите значение',
  options,
  value,
  onChange,
  isInvalid,
  ...rest
}: Props) {
  return (
    <HeroSelect
      {...rest}
      selectedKey={value ?? null}
      onSelectionChange={(key) => onChange?.(key == null ? undefined : String(key))}
      isInvalid={isInvalid || Boolean(errorMessage)}
      className="flex flex-col gap-1"
    >
      {label ? <Label>{label}</Label> : null}
      <HeroSelect.Trigger>
        <HeroSelect.Value>
          {({ isPlaceholder, selectedText }) =>
            isPlaceholder ? (
              <span className="text-default-400">{placeholder}</span>
            ) : (
              selectedText
            )
          }
        </HeroSelect.Value>
        <HeroSelect.Indicator />
      </HeroSelect.Trigger>
      <HeroSelect.Popover>
        <ListBox items={options}>
          {(item) => (
            <ListBoxItem id={item.id} textValue={item.label}>
              {item.label}
            </ListBoxItem>
          )}
        </ListBox>
      </HeroSelect.Popover>
      {description ? <Description>{description}</Description> : null}
      {errorMessage ? <FieldError>{errorMessage}</FieldError> : null}
    </HeroSelect>
  )
}
