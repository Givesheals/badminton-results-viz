import type { OpponentNote } from './opponentNotes'

export type SavedTourNote = {
  body: string
  tags: string[]
}

export const TOUR_VIEWING_PLAYER = 'Simon Parker'

export const TOUR_STORY = {
  partner: 'Martin Crossley',
  noteTarget: 'Theo Marsh',
  qfLoss: 'Daniel Hughes',
  qfLossPartner: 'Morgan Taylor',
  busy: 'Callum Reed',
  boxWin: 'Owen Blake',
  doublesUpset: 'Simon Gilhooly',
  doublesUpsetPartner: 'Paul Andrew Mayfield',
} as const

export const TOUR_NOTE_BODY = 'Flicks a lot. Stand slightly back on receive.'

export const TOUR_NOTE_TAGS = ['Flat-pace specialist', 'Smash at forehand'] as const

export const TOUR_NOTE_EXTRA_TAG = 'Lefty'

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
    coach: `First, let's record a note on ${TOUR_STORY.noteTarget} ahead of the next time you play them. The note is ready - tap Save.`,
    continueLabel: 'Save note',
  },
  companion: {
    title: 'Draw companion',
    coach: "We're mid-tournament. This is Draw companion: who you have played, who is up next, your notes, and who you could meet later.",
    continueLabel: 'Continue',
  },
  recap: {
    title: 'Tournament recap',
    coach: 'The weekend is over. This recap is the story of it - tap Chemistry increased to open the People stats behind that callout.',
    continueLabel: 'Continue',
  },
  people: {
    title: 'People',
    coach: 'This is the People tab. Have a scroll (this is sample data, not yours), then continue.',
    continueLabel: 'Continue',
  },
  stats: {
    title: 'Stats',
    coach: 'This is the Stats tab: the career picture behind that weekend. Have a look, then subscribe or skip.',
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
  return {
    id: 'premium-demo-tour-note',
    body: note.body,
    target: { kind: 'opponent', name: TOUR_STORY.noteTarget },
    appliesToDisciplines: ['S'],
    tags: { customOpponentStyles: note.tags },
    context: {
      matchKey: 'premium-demo-tour\\0theo',
      competitionName: 'Cambridgeshire Senior Bronze July 2026',
      date: '2026-07-26',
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
