'use client'

import { useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { format } from 'date-fns'

interface Transaction {
  id: number
  date: string
  rentalIncome: string
  managementCosts: string
  otherCosts: string
  netIncome: string
}

interface IncomeChartProps {
  transactions: Transaction[]
}

export function IncomeChart({ transactions }: IncomeChartProps) {
  const chartData = useMemo(() => {
    // Group transactions by month
    const monthlyData: Record<string, {
      month: string
      rentalIncome: number
      totalCosts: number
      netIncome: number
    }> = {}

    transactions.forEach((transaction) => {
      const date = new Date(transaction.date)
      const monthKey = format(date, 'MMM yyyy')

      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = {
          month: monthKey,
          rentalIncome: 0,
          totalCosts: 0,
          netIncome: 0,
        }
      }

      monthlyData[monthKey].rentalIncome += parseFloat(transaction.rentalIncome)
      monthlyData[monthKey].totalCosts +=
        parseFloat(transaction.managementCosts) + parseFloat(transaction.otherCosts)
      monthlyData[monthKey].netIncome += parseFloat(transaction.netIncome)
    })

    return Object.values(monthlyData).sort((a, b) => {
      const dateA = new Date(a.month)
      const dateB = new Date(b.month)
      return dateA.getTime() - dateB.getTime()
    })
  }, [transactions])

  if (transactions.length === 0) {
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Monthly Income Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip
              formatter={(value: number) => `£${value.toFixed(2)}`}
            />
            <Legend />
            <Bar dataKey="rentalIncome" fill="#10b981" name="Rental Income" />
            <Bar dataKey="totalCosts" fill="#ef4444" name="Total Costs" />
            <Bar dataKey="netIncome" fill="#3b82f6" name="Net Income" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
