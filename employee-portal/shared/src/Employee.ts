import { z } from 'zod'

export const employeeSchema = z.object({
  id: z.number().int().positive(),
  name: z.string().trim().min(1),
  department: z.string().trim().min(1),
  salary: z.number().finite(),
})

export const employeeCreateSchema = employeeSchema.omit({ id: true }).extend({
  salary: z.preprocess((value) => {
    if (typeof value === 'string') {
      return Number(value)
    }
    return value
  }, z.number().finite()),
})

export const employeeArraySchema = z.array(employeeSchema)

export type Employee = z.infer<typeof employeeSchema>
export type EmployeeCreate = z.infer<typeof employeeCreateSchema>
