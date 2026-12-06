import type { NormalizedMatch } from '../types/matchHistory'
import type { DrawScoutLaterOpponent } from './drawScout'
import type { DrawPlayer } from './drawTypes'
import type { OpponentH2HRow } from './opponentMatchups'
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

function tourDrawPlayer(name: string, rating: number): DrawPlayer {
  return {
    name,
    url: `https://badminfo.com/player?name=${encodeURIComponent(name)}`,
    rating,
  }
}

/** Semi-finals and Final only. Semi-finals are lopsided (72 / 28). */
export const TOUR_LATER_OPPONENTS: DrawScoutLaterOpponent[] = [
  {
    opponentSide: [tourDrawPlayer('Felix Grant', 525)],
    disciplineCode: 'OS',
    roundLabel: 'Semi-finals',
    probability: 0.72,
  },
  {
    opponentSide: [tourDrawPlayer('James Chen', 575)],
    disciplineCode: 'OS',
    roundLabel: 'Semi-finals',
    probability: 0.28,
  },
  {
    opponentSide: [tourDrawPlayer('Felix Grant', 525)],
    disciplineCode: 'OS',
    roundLabel: 'Final',
    probability: 0.58,
  },
  {
    opponentSide: [tourDrawPlayer('Callum Reed', 548)],
    disciplineCode: 'OS',
    roundLabel: 'Final',
    probability: 0.42,
  },
]

export const TOUR_LATER_NOTES: Record<string, SavedTourNote> = {
  'James Chen': {
    body: 'Holds serve well. Attack the backhand early.',
    tags: ['High serve', 'Slow to the net'],
  },
  'Callum Reed': {
    body: 'Rushes the net after a lift. Keep it tight to the body.',
    tags: ['Smash at forehand'],
  },
}

export const TOUR_STEPS = ['notes', 'companion', 'recap', 'people', 'stats'] as const

export type TourStepId = (typeof TOUR_STEPS)[number]

export type TourCoachCopy = {
  title: string
  coach: string
  continueLabel: string
  /** Companion: shown after they open View notes. */
  coachAfter?: string
}

export const TOUR_STEP_META: Record<TourStepId, TourCoachCopy> = {
  notes: {
    title: 'Record a note',
    coach: `Imagine you have just played ${TOUR_STORY.noteTarget}. Add a note so you have a tactical edge from the start next time. Change the text or tags if you like, or tap "Save" as it is.`,
    continueLabel: 'Continue',
  },
  companion: {
    title: 'Draw companion',
    coach: `Now you are at the next tournament, and you have ${TOUR_STORY.noteTarget} in the next game. Open "View notes" in Draw companion to see what you wrote last time.`,
    coachAfter:
      'You can also see the probabilities for later rounds. Open "See who you could meet", then look at the Semi-finals and Final.',
    continueLabel: 'Continue',
  },
  recap: {
    title: 'Tournament recap',
    coach: `The tournament is now finished. Two group wins, then a quarter-final loss in Open Singles. Tap "A new nemesis" to open People.`,
    continueLabel: 'Continue',
  },
  people: {
    title: 'People',
    coach: `${TOUR_STORY.qfLoss} is now on your Nemeses list. Partner chemistry shows you which partners you're over (or under) performing with.`,
    continueLabel: 'Continue',
  },
  stats: {
    title: 'Stats',
    coach: 'This is the Stats tab: the career picture behind that weekend. Tap "Subscribe to Premium" if you want this for your results, or "No thanks" to close.',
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

export const TOUR_NEMESIS_RANK = 3

export function buildTourNemesisRow(): OpponentH2HRow {
  return {
    opponentName: TOUR_STORY.qfLoss,
    wins: 1,
    losses: 4,
    games: 5,
    lossPercent: 80,
    ratedUpsetWins: 0,
    avgRatingGap: null,
    avgLossRatingGap: 8,
    nemesisScore: 3.2,
  }
}

/** Extra H2H so expanding Harry Quinn on People shows a short record. */
export function buildTourNemesisMatches(): NormalizedMatch[] {
  return [
    tourMatch({
      competitionName: 'Norfolk Senior Bronze May 2025',
      date: '2025-05-10',
      discipline: 'OS',
      opponents: TOUR_STORY.qfLoss,
      outcome: 'loss',
      scoreSummary: '18-21, 16-21',
      raw: { Round: 'Group' },
    }),
    tourMatch({
      competitionName: 'Suffolk Senior Bronze November 2025',
      date: '2025-11-08',
      discipline: 'OS',
      opponents: TOUR_STORY.qfLoss,
      outcome: 'loss',
      scoreSummary: '19-21, 17-21',
      raw: { Round: 'Quarter-final' },
    }),
    tourMatch({
      competitionName: 'Essex Senior Bronze January 2026',
      date: '2026-01-17',
      discipline: 'OS',
      opponents: TOUR_STORY.qfLoss,
      outcome: 'win',
      scoreSummary: '21-18, 21-16',
      raw: { Round: 'Group' },
    }),
    tourMatch({
      competitionName: 'Hertfordshire Senior Bronze March 2026',
      date: '2026-03-14',
      discipline: 'OS',
      opponents: TOUR_STORY.qfLoss,
      outcome: 'loss',
      scoreSummary: '21-19, 18-21, 18-21',
      raw: { Round: 'Semi-final' },
    }),
    tourMatch({
      competitionName: TOUR_COMPETITION_NAME,
      date: getPrototypeDrawWeekend().endDate,
      discipline: 'OS',
      opponents: TOUR_STORY.qfLoss,
      outcome: 'loss',
      scoreSummary: '19-21, 21-18, 19-21',
      playerRating: 575,
      raw: { Round: 'Quarter-final', 'Player Rating': 575, 'Tournament Category': 'Bronze' },
    }),
  ]
}
