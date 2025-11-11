'use client'

import { useState } from 'react'
import { formatCurrency } from '@/lib/utils'
import { format } from 'date-fns'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'

interface Transaction {
  id: number
  date: string
  rentalIncome: string
  managementCosts: string
  otherCosts: string
  netIncome: string
  description: string | null
}

interface TransactionsTableProps {
  transactions: Transaction[]
  onDelete: (id: number) => void
}

export function TransactionsTable({ transactions, onDelete }: TransactionsTableProps) {
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this transaction?')) {
      return
    }

    setDeletingId(id)
    try {
      const response = await fetch(`/api/transactions/${id}`, {
        method: 'DELETE',
      })

      if (!response.ok) {
        throw new Error('Failed to delete transaction')
      }

      onDelete(id)
    } catch (error) {
      alert('Failed to delete transaction')
    } finally {
      setDeletingId(null)
    }
  }

  if (transactions.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No transactions found. Add your first transaction to get started.
      </div>
    )
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Description</TableHead>
            <TableHead className="text-right">Rental Income</TableHead>
            <TableHead className="text-right">Management Costs</TableHead>
            <TableHead className="text-right">Other Costs</TableHead>
            <TableHead className="text-right">Net Income</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((transaction) => (
            <TableRow key={transaction.id}>
              <TableCell className="font-medium">
                {format(new Date(transaction.date), 'MMM dd, yyyy')}
              </TableCell>
              <TableCell>{transaction.description || '-'}</TableCell>
              <TableCell className="text-right text-green-600 font-medium">
                {formatCurrency(transaction.rentalIncome)}
              </TableCell>
              <TableCell className="text-right text-red-600">
                {formatCurrency(transaction.managementCosts)}
              </TableCell>
              <TableCell className="text-right text-red-600">
                {formatCurrency(transaction.otherCosts)}
              </TableCell>
              <TableCell className="text-right font-semibold">
                {formatCurrency(transaction.netIncome)}
              </TableCell>
              <TableCell className="text-right">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(transaction.id)}
                  disabled={deletingId === transaction.id}
                >
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
