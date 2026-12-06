import type { PartnerChemistryRow } from '../../../lib/partnerChemistry'
import { formatWholePercent } from '../../../lib/formatNumbers'
import { TOUR_STORY } from '../../../lib/premiumDemoTour'
import { TabSubgroupHeading } from '../../dashboard/DashboardTabs'
import { PartnerChemistryChart } from '../../charts/PartnerChemistryChart'
import { TourTabChrome } from './TourTabChrome'

function chemistryRow(
  partnerName: string,
  overperformance: number,
  games: number,
  wins: number,
): PartnerChemistryRow {
  const losses = games - wins
  return {
    partnerName,
    games,
    competitions: Math.max(2, Math.round(games / 3)),
    wins,
    losses,
    ratedGames: games,
    actualWinPercent: (wins / games) * 100,
    expectedWinPercent: (wins / games) * 100 - overperformance,
    overperformance,
    avgPlayerRating: 610,
    avgPartnerRating: 600,
    avgTeamRating: 605,
    chemistryRatingPoints: Math.round(overperformance),
    adjustedPartnershipRating: 605 + Math.round(overperformance),
  }
}

const CHEMISTRY_ROWS: PartnerChemistryRow[] = [
  chemistryRow(TOUR_STORY.partner, 9, 18, 11),
  chemistryRow('Sara Moore', 4.2, 12, 7),
  chemistryRow('Murray Wright', 1.1, 9, 5),
  chemistryRow('Alisha Johnson', -2.4, 8, 3),
  chemistryRow('Corinna Wong', -5.8, 6, 2),
]

const NEMESES = [
  { rank: 1, name: 'James Chen', meetings: 6, wins: 1, losses: 5, lossPercent: 83 },
  { rank: 2, name: 'Dan Martyres', meetings: 5, wins: 1, losses: 4, lossPercent: 80 },
  {
    rank: 3,
    name: TOUR_STORY.qfLoss,
    meetings: 4,
    wins: 1,
    losses: 3,
    lossPercent: 75,
    isNew: true,
  },
  { rank: 4, name: 'Callum Reed', meetings: 4, wins: 1, losses: 3, lossPercent: 75 },
] as const

export function TourPeopleStep({ onActivity }: { onActivity: () => void }) {
  return (
    <div className="space-y-5" onClick={onActivity}>
      <TourTabChrome active="People" />

      <div className="space-y-3">
        <TabSubgroupHeading>Who I play with</TabSubgroupHeading>
        <article className="scroll-mt-32 rounded-2xl card-frame bg-white p-4 shadow-sm">
          <h3 className="font-medium text-ink-900">Partner chemistry</h3>
          <p className="mt-1 text-xs text-ink-500">
            Wins vs expected. {TOUR_STORY.partner} is the partner from that recap.
          </p>
          <div className="mt-3">
            <PartnerChemistryChart data={CHEMISTRY_ROWS} displayMode="chemistry" />
          </div>
        </article>
      </div>

      <div className="space-y-3">
        <TabSubgroupHeading>Who I play against</TabSubgroupHeading>
        <article className="rounded-2xl card-frame bg-white p-4 shadow-sm">
          <h4 className="text-xs font-medium uppercase tracking-wide text-loss-700">Nemeses</h4>
          <ol className="mt-1.5 space-y-1.5">
            {NEMESES.map((row) => (
              <li
                key={row.name}
                className={`rounded-lg card-frame bg-white py-2.5 pr-3 pl-2.5 ${
                  'isNew' in row && row.isNew ? 'ring-2 ring-brand-300' : ''
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-loss-100 text-xs font-bold tabular-nums text-loss-700 ring-1 ring-loss-100">
                    {row.rank}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-ink-900">
                      {row.name}
                      {'isNew' in row && row.isNew ? (
                        <span className="ml-2 text-xs font-semibold text-brand-700">New</span>
                      ) : null}
                    </p>
                    <p className="text-xs text-ink-600">
                      {row.meetings} meetings · {row.wins} win
                      {row.wins === 1 ? '' : 's'} · {formatWholePercent(row.lossPercent)} losses
                    </p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold tabular-nums text-loss-700">
                    {row.losses}
                    <span className="ml-0.5 text-xs font-normal text-loss-700/80">losses</span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </div>
  )
}
