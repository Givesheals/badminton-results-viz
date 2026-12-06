import { useMemo, useState } from 'react'
import { getDisciplineStyle } from '../../../lib/disciplineStyle'
import {
  formatDrawRoundSectionHeading,
  formatLaterOpponentProbability,
  formatMatchupIntelTeaser,
  groupLaterOpponentsByRound,
  type DrawScoutLaterOpponent,
} from '../../../lib/drawScout'
import type { DrawMatchup, DrawPlayer } from '../../../lib/drawTypes'
import { formatScoutingTagsForDisplay } from '../../../lib/noteTags'
import {
  TOUR_LATER_NOTES,
  TOUR_LATER_OPPONENTS,
  TOUR_STORY,
  TOUR_VIEWING_PLAYER,
  type SavedTourNote,
} from '../../../lib/premiumDemoTour'
import { DrawIntelToggle, DrawMatchupRow } from '../../notes/DrawMatchupRow'
import { DrawPairNames } from '../../notes/DrawPairNames'
import { NoteTagChips } from '../../notes/NoteTagPicker'

type CompanionPhase = 'notes' | 'later'

type Props = {
  note: SavedTourNote
  onPhaseChange: (phase: CompanionPhase) => void
  onActivity: () => void
}

function tourPlayer(name: string, rating: number): DrawPlayer {
  return {
    name,
    url: `https://badminfo.com/player?name=${encodeURIComponent(name)}`,
    rating,
  }
}

function TourLaterNoteBody({ note }: { note: SavedTourNote }) {
  const tagLabels = formatScoutingTagsForDisplay({
    customOpponentStyles: note.tags,
  })
  return (
    <div className="space-y-1.5">
      {tagLabels.length > 0 && <NoteTagChips labels={tagLabels} />}
      {note.body.trim() !== '' && (
        <p className="text-sm leading-relaxed text-ink-900">
          <span aria-hidden="true">&ldquo;</span>
          {note.body}
          <span aria-hidden="true">&rdquo;</span>
        </p>
      )}
    </div>
  )
}

function TourLaterOpponentCard({ opponent }: { opponent: DrawScoutLaterOpponent }) {
  const [open, setOpen] = useState(false)
  const name = opponent.opponentSide[0]?.name ?? ''
  const note = TOUR_LATER_NOTES[name]
  const teaser = note != null ? formatMatchupIntelTeaser(1, 0) : null

  return (
    <div className="overflow-hidden rounded-xl border border-ink-100 bg-white">
      <div className="flex items-start gap-3 px-3 py-2.5">
        <span className="inline-flex shrink-0 items-center rounded-md bg-brand-50 px-2 py-1 text-xs font-bold tabular-nums text-brand-800">
          {formatLaterOpponentProbability(opponent.probability)}
        </span>
        <div className="min-w-0 flex-1">
          <DrawPairNames
            players={opponent.opponentSide}
            className="min-w-0 text-sm leading-snug text-ink-900"
          />
          <p className="mt-0.5 text-xs leading-snug text-ink-500">1 group game remaining</p>
        </div>
      </div>
      {teaser != null && note != null ? (
        <>
          <DrawIntelToggle open={open} onToggle={() => setOpen((value) => !value)} teaser={teaser} />
          {open ? (
            <div className="space-y-2 border-t border-ink-100 bg-white px-3 py-3">
              <TourLaterNoteBody note={note} />
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  )
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      className={`h-5 w-5 shrink-0 text-ink-500 transition ${open ? 'rotate-180' : ''}`}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.24 4.5a.75.75 0 01-1.08 0l-4.24-4.5a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export function TourCompanionStep({ note, onPhaseChange, onActivity }: Props) {
  const [notesOpen, setNotesOpen] = useState(false)
  const [notesSeen, setNotesSeen] = useState(false)
  const [laterOpen, setLaterOpen] = useState(false)
  const disciplineStyle = getDisciplineStyle('OS')
  const teaser = formatMatchupIntelTeaser(1, 0)
  const playedHeading = formatDrawRoundSectionHeading('Group C', 'played')
  const nextHeading = formatDrawRoundSectionHeading('Group C', 'up-next')

  const roundGroups = useMemo(
    () => groupLaterOpponentsByRound(TOUR_LATER_OPPONENTS),
    [],
  )

  const tagLabels = formatScoutingTagsForDisplay({
    customOpponentStyles: note.tags,
  })

  const simon = tourPlayer(TOUR_VIEWING_PLAYER, 572)
  const playedMatchup: DrawMatchup = {
    id: 'tour-os-owen',
    roundLabel: 'Group C',
    yourSide: [simon],
    opponentSide: [tourPlayer(TOUR_STORY.boxWin, 536)],
    result: { outcome: 'win', scoreSummary: '21-15, 21-12' },
  }
  const nextMatchup: DrawMatchup = {
    id: 'tour-os-theo',
    roundLabel: 'Group C',
    yourSide: [simon],
    opponentSide: [tourPlayer(TOUR_STORY.noteTarget, 555)],
  }

  function toggleNotes() {
    const opening = !notesOpen
    setNotesOpen(opening)
    if (opening) {
      setNotesSeen(true)
      onPhaseChange('later')
      if (laterOpen) onActivity()
    }
  }

  function toggleLater() {
    const opening = !laterOpen
    setLaterOpen(opening)
    if (opening && notesSeen) onActivity()
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-brand-200/80 bg-gradient-to-b from-brand-50/50 to-white shadow-sm">
      <div className="border-b border-brand-100/80 px-4 py-3 sm:px-5">
        <h3 className="text-lg font-semibold text-ink-900">Draw companion</h3>
      </div>

      <div className="px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${disciplineStyle.accentClass}`} aria-hidden />
          <h4 className="text-sm font-bold text-ink-900">Open Singles</h4>
          <span className="inline-flex items-center rounded-full bg-court-100 px-2.5 py-0.5 text-xs font-semibold text-court-700">
            Group stages next
          </span>
        </div>

        <div className="mt-3">
          <p className="text-[11px] font-medium uppercase tracking-wide text-ink-400">
            {playedHeading.title}
          </p>
          <div className="mt-1">
            <DrawMatchupRow matchup={playedMatchup} disciplineCode="OS" compactResult />
          </div>
        </div>

        <div className="mt-4">
          <p className="mb-1.5 text-sm font-semibold tracking-tight text-ink-900">
            {nextHeading.title}
          </p>
          <div className={notesSeen ? undefined : 'rounded-xl animate-tour-target-glow'}>
            <DrawMatchupRow
              matchup={nextMatchup}
              disciplineCode="OS"
              expandable={
                teaser == null
                  ? undefined
                  : {
                      open: notesOpen,
                      onToggle: toggleNotes,
                      teaser,
                    }
              }
              notes={
                <div className="space-y-1.5">
                  {tagLabels.length > 0 && <NoteTagChips labels={tagLabels} />}
                  {note.body.trim() !== '' && (
                    <p className="text-sm leading-relaxed text-ink-900">
                      <span aria-hidden="true">&ldquo;</span>
                      {note.body}
                      <span aria-hidden="true">&rdquo;</span>
                    </p>
                  )}
                </div>
              }
            />
          </div>
        </div>

        <div className="mt-4">
          <p className="mb-1.5 text-sm font-semibold tracking-tight text-ink-900">Later rounds</p>
          <div
            className={`overflow-hidden rounded-xl border border-ink-100 bg-white shadow-sm ${
              notesSeen && !laterOpen ? 'animate-tour-target-glow' : ''
            }`}
          >
            <div className={`rounded-r border-l-4 ${disciplineStyle.borderClass}`}>
              <button
                type="button"
                onClick={toggleLater}
                className="flex w-full items-center justify-between gap-3 px-3 py-3 text-left transition hover:bg-ink-50/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-200"
                aria-expanded={laterOpen}
              >
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink-900">
                    See who you could meet
                  </span>
                  <span className="mt-0.5 block text-xs font-normal text-ink-500">
                    After the group stages
                  </span>
                </span>
                <ChevronIcon open={laterOpen} />
              </button>
              {laterOpen && (
                <div className="space-y-4 border-t border-ink-100 px-3 py-3">
                  {roundGroups.map((group) => (
                    <div key={group.roundLabel}>
                      <h5 className="mb-1.5 text-sm font-semibold tracking-tight text-ink-900">
                        {group.roundLabel}
                      </h5>
                      <div className="space-y-2">
                        {group.opponents.map((opponent) => (
                          <TourLaterOpponentCard
                            key={`${group.roundLabel}-${opponent.opponentSide.map((p) => p.name).join('-')}`}
                            opponent={opponent}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
