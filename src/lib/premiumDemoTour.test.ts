import { describe, expect, it } from 'vitest'
import { nextTourStep, previousTourStep, TOUR_STEPS, tourStepNumber } from './premiumDemoTour'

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
})
