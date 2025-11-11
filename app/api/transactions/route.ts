import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { Prisma } from '@prisma/client'
import { getFinancialYear } from '@/lib/utils'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const year = searchParams.get('year')

    let whereClause: Prisma.TransactionWhereInput = {}

    if (year) {
      const yearNum = parseInt(year)
      whereClause = {
        financialYear: yearNum,
      }
    }

    const transactions = await prisma.transaction.findMany({
      where: whereClause,
      orderBy: {
        date: 'desc',
      },
    })

    return NextResponse.json(transactions)
  } catch (error) {
    console.error('Error fetching transactions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch transactions' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { date, rentalIncome, managementCosts, otherCosts, description } = body

    // Calculate net income
    const netIncome = parseFloat(rentalIncome) - parseFloat(managementCosts) - parseFloat(otherCosts)

    // Calculate financial year from date
    const transactionDate = new Date(date)
    const financialYear = getFinancialYear(transactionDate)

    const transaction = await prisma.transaction.create({
      data: {
        date: transactionDate,
        financialYear,
        rentalIncome: new Prisma.Decimal(rentalIncome),
        managementCosts: new Prisma.Decimal(managementCosts),
        otherCosts: new Prisma.Decimal(otherCosts),
        netIncome: new Prisma.Decimal(netIncome),
        description: description || null,
      },
    })

    return NextResponse.json(transaction, { status: 201 })
  } catch (error) {
    console.error('Error creating transaction:', error)
    return NextResponse.json(
      { error: 'Failed to create transaction' },
      { status: 500 }
    )
  }
}
