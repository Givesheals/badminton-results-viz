import { useState } from 'react'
import { formatLaterOpponentProbability } from '../../../lib/drawScout'
import { getDisciplineStyle } from '../../../lib/disciplineStyle'
import type { DrawMatchup, DrawPlayer } from '../../../lib/drawTypes'
import {
  TOUR_STORY,
  type SavedTourNote,
} from '../../../lib/premiumDemoTour'
import { DisciplineChip } from '../../discipline/DisciplineChip'
import { DrawMatchupRow } from '../../notes/DrawMatchupRow'

type Props = {
  note: SavedTourNote
}

function player(name: string, rating?: number): DrawPlayer {
  return { name, url: '', rating }
}

const YOU = player('You', 612)
const PARTNER = player(TOUR_STORY.partner, 598)

const PLAYED: DrawMatchup = {
  id: 'tour-box-1',
  roundLabel: 'Box',
  yourSide: [YOU, PARTNER],
  opponentSide: [player(TOUR_STORY.boxWin, 640), player('Alex Rivera', 601)],
  result: { outcome: 'win', scoreSummary: '21-18, 19-21, 21-16' },
}

const NEXT: DrawMatchup = {
  id: 'tour-box-2',
  roundLabel: 'Box',
  yourSide: [YOU, PARTNER],
  opponentSide: [player(TOUR_STORY.noteTarget, 625), player('Jordan Hale', 590)],
}

const LATER = [
  {
    round: 'Quarter-final',
    name: `${TOUR_STORY.qfLoss} & Casey Moon`,
    probability: 0.62,
  },
  {
    round: 'Semi-final',
    name: 'Drew Kim & Ellis Ward',
    probability: 0.31,
  },
] as const

export function TourCompanionStep({ note }: Props) {
  const [nextOpen, setNextOpen] = useState(true)
  const [laterOpen, setLaterOpen] = useState(true)

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-lg font-semibold text-ink-900">Draw companion</h3>
        <p className="text-xs text-ink-500">County Gold · Cambridge</p>
      </div>

      <div
        className="w-fit max-w-full rounded-md border border-loss-100 bg-loss-50 px-2 py-1"
        role="status"
      >
        <p className="text-[11px] font-semibold leading-tight text-loss-700">
          {TOUR_STORY.busy} still playing XD
        </p>
        <p className="text-[10px] font-medium leading-tight text-loss-600/85">QF next</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <DisciplineChip code="MD" />
        <p className="text-sm font-semibold text-ink-900">Men's Doubles</p>
        <p className="text-xs text-ink-500">Box · you have played 1 of 2</p>
      </div>

      <DrawMatchupRow matchup={PLAYED} disciplineCode="MD" />

      <DrawMatchupRow
        matchup={NEXT}
        disciplineCode="MD"
        expandable={{
          open: nextOpen,
          onToggle: () => setNextOpen((value) => !value),
          teaser: { hasNotes: true, notesCta: 'Your note', gamesLabel: null },
        }}
        notes={
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">
              Your note on {TOUR_STORY.noteTarget}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {note.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-md border border-notes-amber/35 bg-notes-amber-soft px-2 py-0.5 text-xs font-medium text-notes-amber-ink"
                >
                  {tag}
                </span>
              ))}
            </div>
            <p className="text-sm text-ink-800">{note.body}</p>
          </div>
        }
      />

      <div className="overflow-hidden rounded-xl border border-ink-100 bg-white shadow-sm">
        <div className={`rounded-r border-l-4 ${getDisciplineStyle('MD').borderClass}`}>
          <button
            type="button"
            onClick={() => setLaterOpen((value) => !value)}
            className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left hover:bg-ink-50/80"
            aria-expanded={laterOpen}
          >
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-ink-900">
                See who you could meet
              </span>
              <span className="mt-0.5 block text-xs font-normal text-ink-500">
                After this box game
              </span>
            </span>
          </button>
          {laterOpen && (
            <div className="space-y-2 border-t border-ink-100 px-3 py-3">
              {LATER.map((row) => (
                <div key={row.round} className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-ink-500">{row.round}</p>
                    <p className="text-sm text-ink-900">{row.name}</p>
                  </div>
                  <p className="text-sm font-semibold tabular-nums text-ink-800">
                    {formatLaterOpponentProbability(row.probability)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
