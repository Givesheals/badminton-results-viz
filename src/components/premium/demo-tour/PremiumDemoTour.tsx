import { createPortal } from 'react-dom'
import { useEffect, useId, useRef, useState } from 'react'
import { OpponentNotesProvider } from '../../../context/OpponentNotesContext'
import {
  TOUR_NOTE_BODY,
  TOUR_NOTE_TAGS,
  TOUR_STEP_META,
  TOUR_VIEWING_PLAYER,
  nextTourStep,
  previousTourStep,
  type SavedTourNote,
  type TourStepId,
} from '../../../lib/premiumDemoTour'
import { TourCoachDock } from './TourCoachDock'
import { TourCompanionStep } from './TourCompanionStep'
import { TourNotesStep } from './TourNotesStep'
import { TourPeopleStep } from './TourPeopleStep'
import { TourRecapStep } from './TourRecapStep'
import { TourStatsStep } from './TourStatsStep'

type Props = {
  open: boolean
  onClose: () => void
  onSubscribe: () => void
}

const DEFAULT_NOTE: SavedTourNote = {
  body: TOUR_NOTE_BODY,
  tags: [...TOUR_NOTE_TAGS],
}

export function PremiumDemoTour({ open, onClose, onSubscribe }: Props) {
  const panelRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const [step, setStep] = useState<TourStepId>('notes')
  const [note, setNote] = useState<SavedTourNote>(DEFAULT_NOTE)
  const [stepDone, setStepDone] = useState<Partial<Record<TourStepId, boolean>>>({})
  const [companionPhase, setCompanionPhase] = useState<'notes' | 'later'>('notes')

  function markStepDone(id: TourStepId = step) {
    setStepDone((current) => (current[id] ? current : { ...current, [id]: true }))
  }

  useEffect(() => {
    if (!open) return
    setStep('notes')
    setNote(DEFAULT_NOTE)
    setStepDone({})
    setCompanionPhase('notes')
  }, [open])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  useEffect(() => {
    if (open) panelRef.current?.focus()
  }, [open, step])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [step])

  useEffect(() => {
    const pane = scrollRef.current
    if (!pane || !open) return
    if (step !== 'people' && step !== 'stats') return

    function onScroll() {
      if ((pane?.scrollTop ?? 0) > 24) markStepDone(step)
    }
    pane.addEventListener('scroll', onScroll, { passive: true })
    return () => pane.removeEventListener('scroll', onScroll)
  }, [open, step])

  if (!open) return null

  function goNext() {
    const next = nextTourStep(step)
    if (next) setStep(next)
  }

  function goBack() {
    const previous = previousTourStep(step)
    if (previous) setStep(previous)
  }

  function handlePrimary() {
    if (!stepDone[step]) return
    if (step === 'stats') {
      onClose()
      onSubscribe()
      return
    }
    goNext()
  }

  return createPortal(
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
      className="fixed inset-0 z-[90] flex flex-col bg-ink-100 outline-none"
    >
      <TourCoachDock
        step={step}
        titleId={titleId}
        primaryDisabled={!stepDone[step]}
        hidePrimary={step === 'notes' || step === 'recap'}
        onPrimary={handlePrimary}
        onBack={goBack}
        onSkip={onClose}
        canGoBack={previousTourStep(step) != null}
        coachOverride={
          step === 'companion' && companionPhase === 'later'
            ? TOUR_STEP_META.companion.coachAfter
            : undefined
        }
      />

      <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-6">
        <div className="mx-auto w-full max-w-2xl">
          <OpponentNotesProvider playerName={TOUR_VIEWING_PLAYER}>
          {step === 'notes' && (
            <TourNotesStep
              note={note}
              onChange={setNote}
              onSave={(saved) => {
                setNote(saved)
                setStep('companion')
              }}
            />
          )}
          {step === 'companion' && (
            <TourCompanionStep
              note={note}
              onPhaseChange={setCompanionPhase}
              onActivity={() => markStepDone('companion')}
            />
          )}
          {step === 'recap' && (
            <TourRecapStep
              onOpenCallout={() => {
                setStep('people')
              }}
            />
          )}
          {step === 'people' && (
            <TourPeopleStep onActivity={() => markStepDone('people')} />
          )}
          {step === 'stats' && <TourStatsStep onActivity={() => markStepDone('stats')} />}
          </OpponentNotesProvider>
        </div>
      </div>
    </div>,
    document.body,
  )
}
