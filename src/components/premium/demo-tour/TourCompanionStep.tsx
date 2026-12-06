import { useMemo } from 'react'
import {
  TOUR_VIEWING_PLAYER,
  buildTourCompanionNote,
  type SavedTourNote,
} from '../../../lib/premiumDemoTour'
import { cambridgeTournamentPage } from '../../../lib/tournamentPageMockData'
import { DrawScoutCard } from '../../notes/DrawScoutCard'

type Props = {
  note: SavedTourNote
  onActivity: () => void
}

export function TourCompanionStep({ note, onActivity }: Props) {
  const allNotes = useMemo(() => [buildTourCompanionNote(note)], [note])

  return (
    <div onClick={onActivity}>
      <DrawScoutCard
        playerName={TOUR_VIEWING_PLAYER}
        allNotes={allNotes}
        allMatches={[]}
        forcedVisible
        initialCompetitionSlug={cambridgeTournamentPage.drawCompanionSlug}
        initialPlayerName={TOUR_VIEWING_PLAYER}
      />
    </div>
  )
}
