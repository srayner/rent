import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number | string): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
  }).format(num)
}

/**
 * Calculate UK financial year from a date
 * UK financial year runs from April 6 to April 5
 * @param date - The date to calculate financial year for
 * @returns The financial year (e.g., 2024 for period April 6, 2024 - April 5, 2025)
 */
export function getFinancialYear(date: Date): number {
  const year = date.getFullYear()
  const month = date.getMonth() // 0-indexed (0 = January)
  const day = date.getDate()

  // UK financial year starts on April 6 (month 3, day 6)
  // If date is April 6 or later, FY is current year
  // If date is before April 6, FY is previous year
  if (month > 3 || (month === 3 && day >= 6)) {
    return year
  } else {
    return year - 1
  }
}

/**
 * Get list of financial years for the dropdown
 */
export function getAccountingYears(): number[] {
  const currentFY = getFinancialYear(new Date())
  const years: number[] = []
  for (let i = currentFY; i >= currentFY - 10; i--) {
    years.push(i)
  }
  return years
}
