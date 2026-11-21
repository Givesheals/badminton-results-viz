export type PremiumPlan = 'monthly' | 'yearly'

export const PREMIUM_MONTHLY_PRICE_GBP = 6.99
export const PREMIUM_YEARLY_PRICE_GBP = 69.99
export const PREMIUM_YEARLY_SAVINGS_GBP = 13.89

/** Demo BE numbers that simulate "already subscribed by another account". */
export const DEMO_BE_NUMBER_TAKEN = '1000001'

export function formatPriceGbp(amount: number): string {
  return `£${amount.toFixed(2)}`
}

export function planLabel(plan: PremiumPlan): string {
  return plan === 'monthly' ? 'Monthly' : 'Yearly'
}

export function planPriceGbp(plan: PremiumPlan): number {
  return plan === 'monthly' ? PREMIUM_MONTHLY_PRICE_GBP : PREMIUM_YEARLY_PRICE_GBP
}

export function planBillingDescription(plan: PremiumPlan): string {
  if (plan === 'monthly') {
    return `${formatPriceGbp(PREMIUM_MONTHLY_PRICE_GBP)}/month`
  }
  return `${formatPriceGbp(PREMIUM_YEARLY_PRICE_GBP)}/year`
}

/** Yearly price spread over 12 months, rounded to the nearest penny. */
export function yearlyPricePerMonthGbp(): number {
  return Math.round((PREMIUM_YEARLY_PRICE_GBP / 12) * 100) / 100
}

/** The amount shown as the main price. Always a per-month figure. */
export function planPricePerMonthGbp(plan: PremiumPlan): number {
  return plan === 'monthly' ? PREMIUM_MONTHLY_PRICE_GBP : yearlyPricePerMonthGbp()
}

/** How the chosen plan is actually charged, shown under the plan name. */
export function planBilledAsLine(plan: PremiumPlan): string {
  if (plan === 'monthly') {
    return `${formatPriceGbp(PREMIUM_MONTHLY_PRICE_GBP)} billed monthly`
  }
  return `${formatPriceGbp(PREMIUM_YEARLY_PRICE_GBP)} billed annually`
}

/** Share of twelve monthly payments saved by paying yearly, rounded to the nearest percent. */
export const PREMIUM_YEARLY_SAVINGS_PERCENT = Math.round(
  (PREMIUM_YEARLY_SAVINGS_GBP / (PREMIUM_MONTHLY_PRICE_GBP * 12)) * 100,
)
