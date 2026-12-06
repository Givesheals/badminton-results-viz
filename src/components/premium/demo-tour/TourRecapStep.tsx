import type { RecapCelebrations, RecapSummaryCard as RecapSummaryCardData } from '../../../lib/tournamentRecap'
import { TOUR_STORY } from '../../../lib/premiumDemoTour'
import { RecapCelebrationHero } from '../../dashboard/recap/RecapCelebrationHero'
import { RecapSummaryCard } from '../../dashboard/recap/RecapSummaryCard'
import { TournamentCategoryChip } from '../../tournament/TournamentCategoryChip'
import { MatchHighlightChip } from '../../dashboard/recap/MatchHighlightChip'

type Props = {
  onOpenChemistry: () => void
}

const CELEBRATIONS: RecapCelebrations = {
  winners: [],
  runnerUps: [],
  jointThirds: [],
  milestones: [
    {
      id: 'tour-pb-od',
      variant: 'personal_best',
      discipline: 'OD',
      disciplineLabel: 'Open Doubles',
      tournamentCategoryLabel: 'Bronze',
      competitionAgeLabel: 'Seniors',
      stage: 'quarter-final',
      stageLabel: 'Quarter-final',
      title: 'Personal best: Quarter-final',
      detail: 'Your deepest Senior Bronze Open Doubles run.',
    },
  ],
  seniorCountyDebut: null,
}

const NEMESIS_CARD: RecapSummaryCardData = {
  id: 'tour-nemesis',
  icon: '🎯',
  label: 'A new nemesis!',
  detail: `You lost to ${TOUR_STORY.qfLoss}. They joined as your 3rd all time nemesis.`,
}

const UPSET_CARD: RecapSummaryCardData = {
  id: 'tour-upset',
  icon: '😮',
  label: 'Big upset!',
  detail: `You beat ${TOUR_STORY.doublesUpset} despite about a 22% chance going in.`,
}

export function TourRecapStep({ onOpenChemistry }: Props) {
  return (
    <section className="overflow-hidden rounded-2xl card-frame bg-white shadow-sm">
      <div className="bg-brand-50/60 px-4 py-4 sm:px-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
          Tournament recap
        </p>
        <div className="mt-2 flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="text-xl font-semibold text-ink-900">
              Cambridgeshire Senior Bronze
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <TournamentCategoryChip label="Bronze" />
              <span className="text-sm text-ink-600">26 Jul 2026</span>
            </div>
          </div>
          <div className="shrink-0 rounded-xl bg-white/80 px-3 py-2 text-center shadow-sm ring-1 ring-ink-100">
            <p className="text-2xl font-semibold tabular-nums text-court-700">50%</p>
            <p className="text-xs text-ink-500">match wins</p>
          </div>
        </div>
      </div>

      <div className="space-y-4 border-t border-ink-100 px-4 py-4 sm:px-5">
        <RecapCelebrationHero celebrations={CELEBRATIONS} startRevealed />

        <button
          type="button"
          onClick={onOpenChemistry}
          className="w-full rounded-lg bg-white px-2.5 py-2 text-left shadow-sm ring-2 ring-brand-300 ring-offset-2 hover:bg-brand-50/40 focus:outline-none focus-visible:ring-brand-400"
        >
          <p className="text-sm font-medium text-ink-900">
            Your chemistry with {TOUR_STORY.partner} increased
          </p>
          <p className="mt-0.5 text-xs leading-snug text-ink-600">
            +18% at this event · overall +4% to +9%. Tap to open People.
          </p>
        </button>

        <div className="grid gap-2 sm:grid-cols-2">
          <RecapSummaryCard card={NEMESIS_CARD} />
          <RecapSummaryCard card={UPSET_CARD} />
        </div>

        <div>
          <h4 className="text-sm font-medium text-ink-900">Open Doubles</h4>
          <p className="mt-0.5 text-xs text-ink-500">with {TOUR_STORY.partner} · Quarter-final</p>
          <ul className="mt-2 space-y-2">
            <li className="flex items-start justify-between gap-3 rounded-lg border border-ink-100 px-3 py-2">
              <div>
                <p className="text-sm text-ink-900">
                  vs {TOUR_STORY.doublesUpset} & {TOUR_STORY.doublesUpsetPartner}
                </p>
                <p className="text-xs text-ink-500">Group · 21-16, 21-19</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <span className="text-xs font-semibold text-gain-700">Win</span>
                <MatchHighlightChip
                  highlight={{
                    id: 'tour-upset-chip',
                    label: 'Big upset!',
                    chipIcon: '😮',
                  }}
                />
              </div>
            </li>
            <li className="flex items-start justify-between gap-3 rounded-lg border border-ink-100 px-3 py-2">
              <div>
                <p className="text-sm text-ink-900">
                  vs {TOUR_STORY.qfLoss} & {TOUR_STORY.qfLossPartner}
                </p>
                <p className="text-xs text-ink-500">Quarter-final · 21-19, 18-21, 19-21</p>
              </div>
              <span className="shrink-0 text-xs font-semibold text-loss-700">Loss</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}
