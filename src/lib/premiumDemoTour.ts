export const TOUR_STORY = {
  partner: 'Sam Ortega',
  noteTarget: 'Riley Hart',
  qfLoss: 'Nico Patel',
  busy: 'Callum Reed',
  boxWin: 'Morgan Blake',
} as const

export const TOUR_NOTE_BODY = 'Flicks a lot. Stand slightly back on receive.'

export const TOUR_NOTE_TAGS = ['Flat-pace specialist', 'Smash at forehand'] as const

export const TOUR_NOTE_EXTRA_TAG = 'Lefty'

export const TOUR_STEPS = ['notes', 'companion', 'recap', 'people', 'stats'] as const

export type TourStepId = (typeof TOUR_STEPS)[number]

export type SavedTourNote = {
  body: string
  tags: string[]
}

export const TOUR_STEP_META: Record<
  TourStepId,
  { title: string; coach: string; continueLabel: string }
> = {
  notes: {
    title: 'Record a note',
    coach: 'This note is ready. Save it - we will bring it back when you draw this player.',
    continueLabel: 'Save note',
  },
  companion: {
    title: 'Draw companion',
    coach: 'Your next game is the person you just noted. Predictions sit under the draw.',
    continueLabel: 'Continue',
  },
  recap: {
    title: 'Tournament recap',
    coach: 'Tap Chemistry increased - that opens the People stats behind the callout.',
    continueLabel: 'Continue',
  },
  people: {
    title: 'People',
    coach: 'This is sample data, not yours. Scroll around, then continue when you have had a look.',
    continueLabel: 'Continue',
  },
  stats: {
    title: 'Stats',
    coach: 'This is the Stats tab - the career picture behind that weekend.',
    continueLabel: 'Subscribe to Premium',
  },
}

export function nextTourStep(step: TourStepId): TourStepId | null {
  const index = TOUR_STEPS.indexOf(step)
  if (index < 0 || index >= TOUR_STEPS.length - 1) return null
  return TOUR_STEPS[index + 1] ?? null
}

export function tourStepNumber(step: TourStepId): number {
  return TOUR_STEPS.indexOf(step) + 1
}
