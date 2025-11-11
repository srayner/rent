'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { transactionSchema, type TransactionFormData } from '@/lib/validations'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface TransactionFormProps {
  onSuccess?: () => void
  initialData?: TransactionFormData & { id?: number }
}

export function TransactionForm({ onSuccess, initialData }: TransactionFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<TransactionFormData>({
    resolver: zodResolver(transactionSchema),
    defaultValues: initialData || {
      date: new Date().toISOString().split('T')[0],
      rentalIncome: '',
      managementCosts: '',
      otherCosts: '',
      description: '',
    },
  })

  // Watch values to calculate net income in real-time
  const rentalIncome = watch('rentalIncome')
  const managementCosts = watch('managementCosts')
  const otherCosts = watch('otherCosts')

  const calculateNetIncome = () => {
    const income = parseFloat(rentalIncome) || 0
    const mgmtCosts = parseFloat(managementCosts) || 0
    const otherCostsVal = parseFloat(otherCosts) || 0
    return income - mgmtCosts - otherCostsVal
  }

  const onSubmit = async (data: TransactionFormData) => {
    setIsSubmitting(true)
    setError(null)

    try {
      const url = initialData?.id
        ? `/api/transactions/${initialData.id}`
        : '/api/transactions'
      const method = initialData?.id ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Failed to save transaction')
      }

      reset()
      onSuccess?.()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{initialData?.id ? 'Edit Transaction' : 'Add New Transaction'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              {...register('date')}
              className={errors.date ? 'border-red-500' : ''}
            />
            {errors.date && (
              <p className="text-sm text-red-500">{errors.date.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="rentalIncome">Rental Income</Label>
            <Input
              id="rentalIncome"
              type="number"
              step="0.01"
              placeholder="0.00"
              {...register('rentalIncome')}
              className={errors.rentalIncome ? 'border-red-500' : ''}
            />
            {errors.rentalIncome && (
              <p className="text-sm text-red-500">{errors.rentalIncome.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="managementCosts">Management Costs</Label>
            <Input
              id="managementCosts"
              type="number"
              step="0.01"
              placeholder="0.00"
              {...register('managementCosts')}
              className={errors.managementCosts ? 'border-red-500' : ''}
            />
            {errors.managementCosts && (
              <p className="text-sm text-red-500">{errors.managementCosts.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="otherCosts">Other Costs</Label>
            <Input
              id="otherCosts"
              type="number"
              step="0.01"
              placeholder="0.00"
              {...register('otherCosts')}
              className={errors.otherCosts ? 'border-red-500' : ''}
            />
            {errors.otherCosts && (
              <p className="text-sm text-red-500">{errors.otherCosts.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Input
              id="description"
              type="text"
              placeholder="Enter a description"
              {...register('description')}
            />
          </div>

          <div className="p-4 bg-muted rounded-md">
            <p className="text-sm font-medium">
              Net Income: <span className="text-lg">£{calculateNetIncome().toFixed(2)}</span>
            </p>
          </div>

          {error && (
            <div className="p-3 bg-destructive/10 text-destructive rounded-md text-sm">
              {error}
            </div>
          )}

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? 'Saving...' : initialData?.id ? 'Update Transaction' : 'Add Transaction'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
