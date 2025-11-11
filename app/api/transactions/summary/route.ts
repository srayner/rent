import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { Prisma } from '@prisma/client'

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
    })

    const summary = transactions.reduce(
      (acc, transaction) => {
        acc.totalRentalIncome += parseFloat(transaction.rentalIncome.toString())
        acc.totalManagementCosts += parseFloat(transaction.managementCosts.toString())
        acc.totalOtherCosts += parseFloat(transaction.otherCosts.toString())
        acc.totalNetIncome += parseFloat(transaction.netIncome.toString())
        return acc
      },
      {
        totalRentalIncome: 0,
        totalManagementCosts: 0,
        totalOtherCosts: 0,
        totalNetIncome: 0,
      }
    )

    return NextResponse.json(summary)
  } catch (error) {
    console.error('Error fetching summary:', error)
    return NextResponse.json(
      { error: 'Failed to fetch summary' },
      { status: 500 }
    )
  }
}
