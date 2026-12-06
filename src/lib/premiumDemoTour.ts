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
  when: string
  showing: string
  action: string
  continueLabel: string
}

export const TOUR_STEP_META: Record<TourStepId, TourCoachCopy> = {
  notes: {
    title: 'Record a note',
    when: 'After a match',
    showing: `A note on ${TOUR_STORY.noteTarget}, ready to save.`,
    action: 'Tap Save. We will bring this back the next time you draw him.',
    continueLabel: 'Save note',
  },
  companion: {
    title: 'Draw companion',
    when: 'Mid-tournament, between games',
    showing:
      'Your live draw: played games, who is up next, notes, and who you could meet later.',
    action: `Find ${TOUR_STORY.noteTarget} under Next, and the busy strip on ${TOUR_STORY.busy}'s card. Then continue.`,
    continueLabel: 'Continue',
  },
  recap: {
    title: 'Tournament recap',
    when: 'After the weekend',
    showing: 'Your recap for this event: the run, the story, and the callouts.',
    action: 'Tap Chemistry increased to open the People stats behind that callout.',
    continueLabel: 'Continue',
  },
  people: {
    title: 'People',
    when: 'After the weekend',
    showing: `The People tab. ${TOUR_STORY.partner} is the chemistry callout; ${TOUR_STORY.qfLoss} is the new nemesis.`,
    action: 'Scroll around (this is sample data, not yours), then continue.',
    continueLabel: 'Continue',
  },
  stats: {
    title: 'Stats',
    when: 'Looking back over your career',
    showing: 'The Stats tab: totals, how results trend, and category milestones.',
    action: 'Have a look, then subscribe or skip.',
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
