'use client'

import { useState, useEffect } from 'react'
import { TransactionForm } from '@/components/transaction-form'
import { TransactionsTable } from '@/components/transactions-table'
import { SummaryCards } from '@/components/summary-cards'
import { IncomeChart } from '@/components/income-chart'
import { Select } from '@/components/ui/select'
import { getAccountingYears, getFinancialYear } from '@/lib/utils'
import { Calendar } from 'lucide-react'

interface Transaction {
  id: number
  date: string
  rentalIncome: string
  managementCosts: string
  otherCosts: string
  netIncome: string
  description: string | null
}

interface Summary {
  totalRentalIncome: number
  totalManagementCosts: number
  totalOtherCosts: number
  totalNetIncome: number
}

export default function Home() {
  const [selectedYear, setSelectedYear] = useState<number>(getFinancialYear(new Date()))
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [summary, setSummary] = useState<Summary>({
    totalRentalIncome: 0,
    totalManagementCosts: 0,
    totalOtherCosts: 0,
    totalNetIncome: 0,
  })
  const [isLoading, setIsLoading] = useState(true)

  const fetchData = async () => {
    setIsLoading(true)
    try {
      const [transactionsRes, summaryRes] = await Promise.all([
        fetch(`/api/transactions?year=${selectedYear}`),
        fetch(`/api/transactions/summary?year=${selectedYear}`),
      ])

      if (transactionsRes.ok && summaryRes.ok) {
        const transactionsData = await transactionsRes.json()
        const summaryData = await summaryRes.json()
        setTransactions(transactionsData)
        setSummary(summaryData)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [selectedYear])

  const handleTransactionSuccess = () => {
    fetchData()
  }

  const handleDelete = () => {
    fetchData()
  }

  const years = getAccountingYears()

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-slate-900">Rental Income Tracker</h1>
            <p className="text-slate-600 mt-1">Track and manage your rental property income (UK Financial Years)</p>
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-slate-600" />
            <Select
              value={selectedYear.toString()}
              onChange={(e) => setSelectedYear(parseInt(e.target.value))}
              className="w-48"
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  FY {year}/{(year + 1).toString().slice(-2)}
                </option>
              ))}
            </Select>
          </div>
        </div>

        {/* Summary Cards */}
        {!isLoading && <SummaryCards summary={summary} />}

        {/* Chart */}
        {!isLoading && transactions.length > 0 && (
          <IncomeChart transactions={transactions} />
        )}

        {/* Transaction Form and Table */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <TransactionForm onSuccess={handleTransactionSuccess} />
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-2xl font-semibold mb-4">Transactions</h2>
              {isLoading ? (
                <div className="text-center py-12 text-slate-500">Loading...</div>
              ) : (
                <TransactionsTable
                  transactions={transactions}
                  onDelete={handleDelete}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
