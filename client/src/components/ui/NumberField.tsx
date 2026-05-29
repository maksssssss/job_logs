import type { ReactNode } from 'react'
import {
  Description,
  FieldError,
  Label,
  NumberField as HeroNumberField,
  type NumberFieldProps as HeroNumberFieldProps,
} from '@heroui/react'

interface Props extends Omit<HeroNumberFieldProps, 'children'> {
  label?: ReactNode
  description?: ReactNode
  errorMessage?: ReactNode
}

export function NumberField({
  label,
  description,
  errorMessage,
  isInvalid,
  ...rest
}: Props) {
  return (
    <HeroNumberField {...rest} isInvalid={isInvalid || Boolean(errorMessage)}>
      {label ? <Label>{label}</Label> : null}
      <HeroNumberField.Group>
        <HeroNumberField.DecrementButton />
        <HeroNumberField.Input />
        <HeroNumberField.IncrementButton />
      </HeroNumberField.Group>
      {description ? <Description>{description}</Description> : null}
      {errorMessage ? <FieldError>{errorMessage}</FieldError> : null}
    </HeroNumberField>
  )
}
