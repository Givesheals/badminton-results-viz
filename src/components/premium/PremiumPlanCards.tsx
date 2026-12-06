import {
  formatPriceGbp,
  planBilledAsLine,
  planPricePerMonthGbp,
  PREMIUM_YEARLY_SAVINGS_PERCENT,
  type PremiumPlan,
} from '../../lib/premiumPricing'

type Props = {
  value: PremiumPlan
  onChange: (plan: PremiumPlan) => void
  /** Radio group name, so two pickers on the page do not share a selection. */
  name: string
}

const PLANS: { id: PremiumPlan; title: string }[] = [
  { id: 'yearly', title: 'Yearly' },
  { id: 'monthly', title: 'Monthly' },
]

export function PremiumPlanCards({ value, onChange, name }: Props) {
  return (
    <fieldset>
      <legend className="sr-only">Choose a plan</legend>
      <div className="grid grid-cols-1 gap-2.5">
        {PLANS.map((option) => (
          <PlanCard
            key={option.id}
            name={name}
            plan={option.id}
            title={option.title}
            selected={value === option.id}
            onSelect={onChange}
          />
        ))}
      </div>
    </fieldset>
  )
}

function PlanCard({
  name,
  plan,
  title,
  selected,
  onSelect,
}: {
  name: string
  plan: PremiumPlan
  title: string
  selected: boolean
  onSelect: (plan: PremiumPlan) => void
}) {
  return (
    <label
      className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-3 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-badminfo-link/40 sm:px-4 ${
        selected
          ? 'border border-badminfo-link bg-[#f7f4fb] ring-1 ring-badminfo-link'
          : 'border border-[#e3e3e6] bg-white hover:border-[#cdced6]'
      }`}
    >
      <input
        type="radio"
        name={name}
        checked={selected}
        onChange={() => onSelect(plan)}
        className="sr-only"
      />
      <span className="flex min-w-0 items-start gap-3">
        <span
          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border bg-white ${
            selected ? 'border-badminfo-link' : 'border-[#c8c8cc]'
          }`}
          aria-hidden
        >
          {selected ? <span className="h-2 w-2 rounded-full bg-badminfo-link" /> : null}
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-bold text-ink-900">{title}</span>
          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-xs text-ink-500">{planBilledAsLine(plan)}</span>
            {plan === 'yearly' ? (
              <span className="inline-flex rounded-full bg-[#e5f6ea] px-2 py-0.5 text-xs font-semibold text-[#1c7c45]">
                Save {PREMIUM_YEARLY_SAVINGS_PERCENT}%
              </span>
            ) : null}
          </span>
        </span>
      </span>
      <span className="shrink-0 text-right leading-tight">
        <span className="block text-base font-bold text-ink-900">
          {formatPriceGbp(planPricePerMonthGbp(plan))}
        </span>
        <span className="mt-0.5 block text-xs text-ink-500">/month</span>
      </span>
    </label>
  )
}
