import { z } from 'zod'

export const workTypeSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Минимум 2 символа')
    .max(100, 'Максимум 100 символов'),
  unit: z
    .string()
    .trim()
    .min(1, 'Укажите единицу измерения')
    .max(20, 'Максимум 20 символов'),
})

export type WorkTypeFormValues = z.infer<typeof workTypeSchema>
