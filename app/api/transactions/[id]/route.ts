import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { Prisma } from '@prisma/client'
import { getFinancialYear } from '@/lib/utils'

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()
    const { date, rentalIncome, managementCosts, otherCosts, description } = body

    // Calculate net income
    const netIncome = parseFloat(rentalIncome) - parseFloat(managementCosts) - parseFloat(otherCosts)

    // Calculate financial year from date
    const transactionDate = new Date(date)
    const financialYear = getFinancialYear(transactionDate)

    const transaction = await prisma.transaction.update({
      where: { id: parseInt(id) },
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

    return NextResponse.json(transaction)
  } catch (error) {
    console.error('Error updating transaction:', error)
    return NextResponse.json(
      { error: 'Failed to update transaction' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    await prisma.transaction.delete({
      where: { id: parseInt(id) },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting transaction:', error)
    return NextResponse.json(
      { error: 'Failed to delete transaction' },
      { status: 500 }
    )
  }
}
