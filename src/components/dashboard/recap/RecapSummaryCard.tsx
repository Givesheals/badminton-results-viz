import { DashboardSectionLink } from '../../../context/DashboardNavigationContext'
import type { RecapSummaryCard as RecapSummaryCardData } from '../../../lib/tournamentRecap'

type Props = {
  card: RecapSummaryCardData
  highlighted?: boolean
  onActivate?: () => void
}

export function RecapSummaryCard({ card, highlighted = false, onActivate }: Props) {
  const ringClass = highlighted
    ? 'border border-ink-100/80 animate-tour-target-glow'
    : 'ring-1 ring-ink-100/80'

  const body = (
    <div className="flex items-start gap-2">
      <span className="text-lg leading-none" aria-hidden>
        {card.icon}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-ink-900">{card.label}</p>
        {card.detail && (
          <p className="mt-0.5 text-xs leading-snug text-ink-600">{card.detail}</p>
        )}
        {card.sectionId && onActivate == null && (
          <DashboardSectionLink sectionId={card.sectionId} />
        )}
        {card.sectionId && onActivate != null && (
          <span className="mt-1.5 inline-block text-xs font-medium text-brand-700 underline decoration-brand-300 underline-offset-2">
            Open People
          </span>
        )}
      </div>
    </div>
  )

  if (onActivate != null) {
    return (
      <button
        type="button"
        onClick={onActivate}
        className={`w-full rounded-lg bg-white px-2.5 py-2 text-left shadow-sm ${ringClass} hover:bg-brand-50/40 focus:outline-none focus-visible:ring-brand-400`}
      >
        {body}
      </button>
    )
  }

  return (
    <div className={`rounded-lg bg-white px-2.5 py-2 shadow-sm ${ringClass}`}>{body}</div>
  )
}
