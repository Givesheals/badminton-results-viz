import { PROGRESSION_STAGE_SHORT_LABELS, PROGRESSION_UI_STAGE_ORDER } from '../../../lib/tournamentProgression'
import { SummaryStats } from '../../dashboard/SummaryStats'
import { TourTabChrome } from './TourTabChrome'

const SAMPLE_STATS = {
  playerName: 'Sample player',
  dateFrom: '2024-01-12',
  dateTo: '2026-08-15',
  matchesPlayed: 248,
  gamesPlayed: 612,
  matchWins: 134,
  matchLosses: 114,
  matchWinPercent: 54.0,
  playerPoints: 12840,
  opponentPoints: 12110,
  pointsWinPercent: 51.5,
}

const WEEKEND_WIN_RATES = [42, 48, 51, 47, 55, 50, 58, 50]

const CLAIMED_THROUGH = 'quarter-final'

export function TourStatsStep({ onActivity }: { onActivity: () => void }) {
  return (
    <div className="space-y-4" onClick={onActivity}>
      <TourTabChrome active="Stats" />

      <section className="overflow-hidden rounded-2xl card-frame bg-ink-50/80 shadow-sm">
        <div className="bg-white px-4 py-3 sm:px-5">
          <h3 className="font-medium text-ink-900">All-time summary</h3>
          <p className="mt-0.5 text-xs text-ink-500">Sample career totals</p>
        </div>
        <SummaryStats stats={SAMPLE_STATS} />
      </section>

      <article className="rounded-2xl card-frame bg-white p-4 shadow-sm">
        <h3 className="font-medium text-ink-900">Results over time</h3>
        <p className="mt-1 text-xs text-ink-500">Match win % across recent weekends</p>
        <div className="mt-4 flex h-28 items-end gap-1.5">
          {WEEKEND_WIN_RATES.map((value, index) => (
            <div key={index} className="flex min-w-0 flex-1 flex-col items-center gap-1">
              <div
                className={`w-full rounded-sm ${
                  index === WEEKEND_WIN_RATES.length - 1 ? 'bg-brand-600' : 'bg-brand-200'
                }`}
                style={{ height: `${Math.max(18, value)}%` }}
                title={`${value}%`}
              />
            </div>
          ))}
        </div>
        <p className="mt-2 text-xs text-ink-500">Latest weekend is the recap you just saw.</p>
      </article>

      <article className="rounded-2xl card-frame bg-white p-4 shadow-sm">
        <h3 className="font-medium text-ink-900">Category milestones</h3>
        <p className="mt-1 text-xs text-ink-500">Senior Gold · Men's Doubles</p>
        <ol className="mt-3 flex flex-wrap gap-1.5">
          {PROGRESSION_UI_STAGE_ORDER.map((stage) => {
            const reached =
              PROGRESSION_UI_STAGE_ORDER.indexOf(stage) <=
              PROGRESSION_UI_STAGE_ORDER.indexOf(CLAIMED_THROUGH)
            const isNew = stage === CLAIMED_THROUGH
            return (
              <li
                key={stage}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  isNew
                    ? 'bg-brand-600 text-white'
                    : reached
                      ? 'bg-gain-100 text-gain-800'
                      : 'bg-ink-100 text-ink-400'
                }`}
              >
                {PROGRESSION_STAGE_SHORT_LABELS[stage]}
                {isNew ? ' · PB' : ''}
              </li>
            )
          })}
        </ol>
      </article>
    </div>
  )
}
