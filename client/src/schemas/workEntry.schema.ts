import { z } from 'zod'

export const workEntrySchema = z.object({
  performedAt: z
    .string()
    .min(1, 'Укажите дату выполнения')
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Дата должна быть в формате YYYY-MM-DD'),
  workTypeId: z.string().uuid('Выберите вид работ'),
  volume: z
    .number({ message: 'Объём должен быть числом' })
    .positive('Объём должен быть больше 0')
    .max(1_000_000_000, 'Слишком большой объём'),
  executorFullName: z
    .string()
    .trim()
    .min(2, 'Минимум 2 символа')
    .max(200, 'Максимум 200 символов'),
})

export type WorkEntryFormValues = z.infer<typeof workEntrySchema>
