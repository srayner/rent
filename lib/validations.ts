import { z } from 'zod'

export const transactionSchema = z.object({
  date: z.string().min(1, 'Date is required'),
  rentalIncome: z.string().min(1, 'Rental income is required').refine(
    (val) => !isNaN(parseFloat(val)) && parseFloat(val) >= 0,
    'Must be a valid positive number'
  ),
  managementCosts: z.string().min(1, 'Management costs is required').refine(
    (val) => !isNaN(parseFloat(val)) && parseFloat(val) >= 0,
    'Must be a valid positive number'
  ),
  otherCosts: z.string().min(1, 'Other costs is required').refine(
    (val) => !isNaN(parseFloat(val)) && parseFloat(val) >= 0,
    'Must be a valid positive number'
  ),
  description: z.string().optional(),
})

export type TransactionFormData = z.infer<typeof transactionSchema>
