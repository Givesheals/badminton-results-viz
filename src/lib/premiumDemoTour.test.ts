import { describe, expect, it } from 'vitest'
import {
  buildTourRecap,
  buildTourRecapMatches,
  nextTourStep,
  previousTourStep,
  TOUR_STORY,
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
