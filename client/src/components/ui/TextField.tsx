import type { ReactNode } from 'react'
import {
  Description,
  FieldError,
  Input,
  Label,
  TextField as HeroTextField,
  type TextFieldProps as HeroTextFieldProps,
} from '@heroui/react'

interface Props
  extends Omit<HeroTextFieldProps, 'children'> {
  label?: ReactNode
  description?: ReactNode
  errorMessage?: ReactNode
  placeholder?: string
  type?: string
}

export function TextField({
  label,
  description,
  errorMessage,
  placeholder,
  type,
  isInvalid,
  ...rest
}: Props) {
  return (
    <HeroTextField
      {...rest}
      isInvalid={isInvalid || Boolean(errorMessage)}
      className="flex flex-col gap-1"
    >
      {label ? <Label>{label}</Label> : null}
      <Input type={type} placeholder={placeholder} />
      {description ? <Description>{description}</Description> : null}
      {errorMessage ? <FieldError>{errorMessage}</FieldError> : null}
    </HeroTextField>
  )
}
