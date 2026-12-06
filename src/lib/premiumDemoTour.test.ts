import { describe, expect, it } from 'vitest'
import {
  buildTourNemesisRow,
  buildTourRecap,
  buildTourRecapMatches,
  nextTourStep,
  previousTourStep,
  TOUR_LATER_NOTES,
  TOUR_LATER_OPPONENTS,
  TOUR_NEMESIS_RANK,
  TOUR_STORY,
  TOUR_STEP_META,
  TOUR_STEPS,
  tourStepNumber,
} from './premiumDemoTour'

describe('premiumDemoTour', () => {
  it('walks notes through stats then ends', () => {
    expect(TOUR_STEPS).toEqual(['notes', 'companion', 'recap', 'people', 'stats'])
    expect(nextTourStep('notes')).toBe('companion')
    expect(nextTourStep('companion')).toBe('recap')
    expect(nextTourStep('recap')).toBe('people')
    expect(nextTourStep('people')).toBe('stats')
    expect(nextTourStep('stats')).toBeNull()
  })

  it('walks back from stats to notes then stops', () => {
    expect(previousTourStep('stats')).toBe('people')
    expect(previousTourStep('people')).toBe('recap')
    expect(previousTourStep('recap')).toBe('companion')
    expect(previousTourStep('companion')).toBe('notes')
    expect(previousTourStep('notes')).toBeNull()
  })

  it('numbers steps from 1', () => {
    expect(tourStepNumber('notes')).toBe(1)
    expect(tourStepNumber('stats')).toBe(5)
  })

  it('builds an Open Singles weekend of two group wins then a QF loss', () => {
    const weekend = buildTourRecapMatches().filter(
      (match) => match.competitionName.includes('Cambridgeshire'),
    )
    expect(weekend).toHaveLength(3)
    expect(weekend.every((match) => match.discipline === 'OS')).toBe(true)
    expect(weekend.filter((match) => match.outcome === 'win').map((match) => match.opponents)).toEqual(
      [TOUR_STORY.boxWin, TOUR_STORY.noteTarget],
    )
    const qf = weekend.find((match) => match.outcome === 'loss')
    expect(qf?.opponents).toBe(TOUR_STORY.qfLoss)
    expect(String(qf?.raw.Round)).toBe('Quarter-final')
  })

  it('sets tour coach copy for notes, companion, and recap', () => {
    expect(TOUR_STEP_META.notes.coach).toContain('just played')
    expect(TOUR_STEP_META.notes.coach).toContain(TOUR_STORY.noteTarget)
    expect(TOUR_STEP_META.notes.coach).toContain('"Save"')
    expect(TOUR_STEP_META.companion.coach).toContain('next tournament')
    expect(TOUR_STEP_META.companion.coach).toContain('"View notes"')
    expect(TOUR_STEP_META.companion.coachAfter).toBeDefined()
    expect(TOUR_STEP_META.companion.coachAfter).toContain('"See who you could meet"')
    expect(TOUR_STEP_META.recap.coach.startsWith('The tournament is now finished.')).toBe(true)
    expect(TOUR_STEP_META.recap.coach).toContain('"A new nemesis"')
    expect(TOUR_STEP_META.people.coach).toContain('Partner chemistry')
    expect(TOUR_STEP_META.stats.coach).toContain('"No thanks"')
    expect(TOUR_STEP_META.stats.coach).toContain('"Subscribe to Premium"')
  })

  it('lists only semi-finals and final later opponents, with lopsided semi-final odds', () => {
    expect([...new Set(TOUR_LATER_OPPONENTS.map((item) => item.roundLabel))]).toEqual([
      'Semi-finals',
      'Final',
    ])
    const semis = TOUR_LATER_OPPONENTS.filter((item) => item.roundLabel === 'Semi-finals')
    expect(semis.map((item) => item.probability)).toEqual([0.72, 0.28])
    const namesByRound = TOUR_LATER_OPPONENTS.reduce<Record<string, string[]>>((acc, item) => {
      const name = item.opponentSide[0]?.name ?? ''
      acc[item.roundLabel] = [...(acc[item.roundLabel] ?? []), name]
      return acc
    }, {})
    expect(namesByRound['Semi-finals']).toContain('James Chen')
    expect(namesByRound['Final']).toContain('Callum Reed')
    expect(namesByRound['Final']).not.toContain('James Chen')
    expect(TOUR_LATER_NOTES['James Chen']?.body.length).toBeGreaterThan(0)
    expect(TOUR_LATER_NOTES['Callum Reed']?.body.length).toBeGreaterThan(0)
    expect(buildTourNemesisRow().opponentName).toBe(TOUR_STORY.qfLoss)
    expect(TOUR_NEMESIS_RANK).toBe(3)
  })

  it('produces a recap for that Open Singles weekend', () => {
    const recap = buildTourRecap()
    expect(recap.disciplines).toHaveLength(1)
    expect(recap.disciplines[0]?.discipline).toBe('OS')
    expect(recap.disciplines[0]?.matches).toHaveLength(3)
    expect(recap.countyProgram).toBeNull()
    expect(recap.tournamentCategoryLabel).toBe('Bronze')
    expect(recap.disciplines[0]?.ratingDelta).toBeGreaterThan(0)
    expect(recap.eventSummaries.some((card) => card.label === 'A new nemesis!')).toBe(true)
  })
})
