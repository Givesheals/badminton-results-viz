import type { NormalizedMatch } from '../types/matchHistory'
import type { OpponentNote } from './opponentNotes'
import { getPrototypeDrawWeekend } from './drawScoutPreviewData'
import { computeTournamentRecaps, type TournamentRecap } from './tournamentRecap'

export type SavedTourNote = {
  body: string
  tags: string[]
}

export const TOUR_VIEWING_PLAYER = 'Simon Parker'

export const TOUR_STORY = {
  partner: 'Martin Crossley',
  noteTarget: 'Theo Marsh',
  qfLoss: 'Harry Quinn',
  busy: 'Callum Reed',
  boxWin: 'Owen Blake',
} as const

export const TOUR_NOTE_BODY = 'Flicks a lot. Stand slightly back on receive.'

export const TOUR_NOTE_TAGS = ['Flat-pace specialist', 'Smash at forehand'] as const

export const TOUR_NOTE_PLAYER = 'Premium demo tour'

/** Extra chips shown unselected so people can try tapping a tag. */
export const TOUR_NOTE_SUGGESTED_TAGS = ['Lefty', 'High serve', 'Slow to the net'] as const

export const TOUR_COMPETITION_NAME = 'Cambridgeshire Senior Bronze July 2026'

export const TOUR_NEMESIS_CALLOUT_ID = 'tour-nemesis'

export const TOUR_STEPS = ['notes', 'companion', 'recap', 'people', 'stats'] as const

export type TourStepId = (typeof TOUR_STEPS)[number]

export type TourCoachCopy = {
  title: string
  coach: string
  continueLabel: string
}

export const TOUR_STEP_META: Record<TourStepId, TourCoachCopy> = {
  notes: {
    title: 'Record a note',
    coach: `First, let's record a note on ${TOUR_STORY.noteTarget}. Change the text or tags if you like, or tap Save as it is.`,
    continueLabel: 'Continue',
  },
  companion: {
    title: 'Draw companion',
    coach: `This is your next game: ${TOUR_STORY.noteTarget}, the player you just noted. Open See who you could meet, then continue.`,
    continueLabel: 'Continue',
  },
  recap: {
    title: 'Tournament recap',
    coach: `Two group wins, then a quarter-final loss in Open Singles. Tap A new nemesis to open People.`,
    continueLabel: 'Continue',
  },
  people: {
    title: 'People',
    coach: 'This is the People tab. Nemeses and partners live here. Have a look, then continue.',
    continueLabel: 'Continue',
  },
  stats: {
    title: 'Stats',
    coach: 'This is the Stats tab: the career picture behind that weekend. Subscribe if you want this for your results, or tap No thanks to close.',
    continueLabel: 'Subscribe to Premium',
  },
}

export function nextTourStep(step: TourStepId): TourStepId | null {
  const index = TOUR_STEPS.indexOf(step)
  if (index < 0 || index >= TOUR_STEPS.length - 1) return null
  return TOUR_STEPS[index + 1] ?? null
}

export function previousTourStep(step: TourStepId): TourStepId | null {
  const index = TOUR_STEPS.indexOf(step)
  if (index <= 0) return null
  return TOUR_STEPS[index - 1] ?? null
}

export function tourStepNumber(step: TourStepId): number {
  return TOUR_STEPS.indexOf(step) + 1
}

export function buildTourCompanionNote(note: SavedTourNote): OpponentNote {
  const now = new Date().toISOString()
  const weekend = getPrototypeDrawWeekend()
  return {
    id: 'premium-demo-tour-note',
    body: note.body,
    target: { kind: 'opponent', name: TOUR_STORY.noteTarget },
    appliesToDisciplines: ['S'],
    tags: { customOpponentStyles: note.tags },
    context: {
      matchKey: 'premium-demo-tour\\0theo',
      competitionName: TOUR_COMPETITION_NAME,
      date: weekend.startDate,
      discipline: 'OS',
      disciplineLabel: 'Open singles',
      partnerName: null,
      opponentNames: [TOUR_STORY.noteTarget],
      opponentsDisplay: TOUR_STORY.noteTarget,
      roundLabel: 'Group C',
      outcome: 'win',
      scoreSummary: '21-15, 21-18',
    },
    createdAt: now,
    updatedAt: now,
  }
}

function tourMatch(
  overrides: Partial<NormalizedMatch> &
    Pick<NormalizedMatch, 'competitionName' | 'date' | 'discipline' | 'opponents' | 'outcome'>,
): NormalizedMatch {
  const { raw: rawOverrides, scoreSummary, ...rest } = overrides
  const round = String(rawOverrides?.Round ?? 'Group')
  const scores =
    overrides.outcome === 'loss'
      ? { p1: 19, o1: 21, p2: 21, o2: 18, p3: 19, o3: 21, summary: '19-21, 21-18, 19-21' }
      : { p1: 21, o1: 15, p2: 21, o2: 12, p3: null as number | null, o3: null as number | null, summary: '21-15, 21-12' }

  return {
    tournamentCategory: 'bronze',
    tournamentCategoryLabel: 'Bronze',
    disciplineLabel: 'Open singles',
    playerName: TOUR_VIEWING_PLAYER,
    partnerName: null,
    nonCompetitiveReason: null,
    scoreSummary: scoreSummary ?? scores.summary,
    playerRating: 572,
    competitionAgeGroup: 'Senior',
    ...rest,
    raw: {
      Round: round,
      Discipline: 'OS',
      'Tournament Category': 'Bronze',
      'Player Name': TOUR_VIEWING_PLAYER,
      'Opponent 1 Name': overrides.opponents,
      'Player Game 1 Score': scores.p1,
      'Opponent Game 1 Score': scores.o1,
      'Player Game 2 Score': scores.p2,
      'Opponent Game 2 Score': scores.o2,
      'Player Game 3 Score': scores.p3,
      'Opponent Game 3 Score': scores.o3,
      ...rawOverrides,
    },
  }
}

/** Two group wins then a QF loss in Open Singles, matching the dummy draw story. */
export function buildTourRecapMatches(): NormalizedMatch[] {
  const weekend = getPrototypeDrawWeekend()
  return [
    tourMatch({
      competitionName: 'Norfolk Senior Bronze May 2025',
      date: '2025-05-10',
      discipline: 'OS',
      opponents: 'Jamie Patel',
      outcome: 'loss',
      scoreSummary: '18-21, 16-21',
      raw: { Round: 'Group' },
    }),
    tourMatch({
      competitionName: TOUR_COMPETITION_NAME,
      date: weekend.startDate,
      discipline: 'OS',
      opponents: TOUR_STORY.boxWin,
      outcome: 'win',
      scoreSummary: '21-15, 21-12',
      playerRating: 572,
      raw: { Round: 'Group C', 'Player Rating': 572, 'Tournament Category': 'Bronze' },
    }),
    tourMatch({
      competitionName: TOUR_COMPETITION_NAME,
      date: weekend.startDate,
      discipline: 'OS',
      opponents: TOUR_STORY.noteTarget,
      outcome: 'win',
      scoreSummary: '21-15, 21-18',
      playerRating: 576,
      raw: { Round: 'Group C', 'Player Rating': 576, 'Tournament Category': 'Bronze' },
    }),
    tourMatch({
      competitionName: TOUR_COMPETITION_NAME,
      date: weekend.endDate,
      discipline: 'OS',
      opponents: TOUR_STORY.qfLoss,
      outcome: 'loss',
      scoreSummary: '19-21, 21-18, 19-21',
      playerRating: 575,
      raw: { Round: 'Quarter-final', 'Player Rating': 575, 'Tournament Category': 'Bronze' },
    }),
  ]
}

export function buildTourRecap(): TournamentRecap {
  const { recaps } = computeTournamentRecaps(buildTourRecapMatches())
  const recap = recaps[0]
  if (recap == null) {
    throw new Error('Tour recap matches did not produce a recap')
  }

  return {
    ...recap,
    countyProgram: null,
    tournamentCategoryLabel: 'Bronze',
    eventSummaries: [
      {
        id: TOUR_NEMESIS_CALLOUT_ID,
        icon: '🎯',
        label: 'A new nemesis!',
        detail: `You lost to ${TOUR_STORY.qfLoss}. They joined as your 3rd all time nemesis.`,
        sectionId: 'opponent-matchups',
      },
      ...recap.eventSummaries,
    ],
  }
}
