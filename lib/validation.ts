import { z } from "zod"

export const calculatorInputSchema = z.object({
  date: z.string().optional(),
  location: z.string().optional(),
  weights: z.record(z.string(), z.number().min(0, "Weight must be non-negative").max(10000, "Weight seems too large")),
})

export type CalculatorInput = z.infer<typeof calculatorInputSchema>

export const wasteTypeSchema = z.object({
  id: z.string(),
  name: z.string(),
  icon: z.string(),
  color: z.string(),
  defaultFactor: z.number().positive(),
  unit: z.string(),
})
