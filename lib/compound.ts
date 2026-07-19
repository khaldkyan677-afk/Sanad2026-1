export type CompoundFrequency = "annually" | "semiannually" | "quarterly" | "monthly" | "daily"

export interface CompoundInput {
  principal: number
  monthlyContribution: number
  annualRatePercent: number
  years: number
  compoundFrequency: CompoundFrequency
}

export interface YearlyBreakdown {
  year: number
  /** Total balance at the end of this year */
  balance: number
  /** Cumulative amount contributed out of pocket (principal + contributions) */
  contributions: number
  /** Cumulative interest earned */
  interest: number
}

export interface CompoundResult {
  finalBalance: number
  totalContributions: number
  totalInterest: number
  breakdown: YearlyBreakdown[]
}

const FREQUENCY_PER_YEAR: Record<CompoundFrequency, number> = {
  annually: 1,
  semiannually: 2,
  quarterly: 4,
  monthly: 12,
  daily: 365,
}

/**
 * Calculates compound growth month-by-month for accuracy with monthly
 * contributions, then compounds interest at the selected frequency.
 */
export function calculateCompoundInterest(input: CompoundInput): CompoundResult {
  const { principal, monthlyContribution, annualRatePercent, years, compoundFrequency } = input

  const n = FREQUENCY_PER_YEAR[compoundFrequency]
  const annualRate = annualRatePercent / 100
  const totalMonths = Math.round(years * 12)

  let balance = principal
  let contributed = principal

  // Per-month growth factor derived from the compounding frequency.
  const monthlyGrowth = Math.pow(1 + annualRate / n, n / 12)

  const breakdown: YearlyBreakdown[] = [
    {
      year: 0,
      balance: principal,
      contributions: principal,
      interest: 0,
    },
  ]

  for (let month = 1; month <= totalMonths; month++) {
    balance = balance * monthlyGrowth
    balance += monthlyContribution
    contributed += monthlyContribution

    if (month % 12 === 0 || month === totalMonths) {
      breakdown.push({
        year: month / 12,
        balance,
        contributions: contributed,
        interest: balance - contributed,
      })
    }
  }

  return {
    finalBalance: balance,
    totalContributions: contributed,
    totalInterest: balance - contributed,
    breakdown,
  }
}

export function formatCurrency(value: number, maximumFractionDigits = 0): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits,
  }).format(value)
}
