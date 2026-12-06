import { createPortal } from 'react-dom'
import { useEffect, useId, useRef, useState } from 'react'
import {
  TOUR_NOTE_BODY,
  TOUR_NOTE_TAGS,
  TOUR_STEP_META,
  nextTourStep,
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

export function PremiumDemoTour({ open, onClose, onSubscribe }: Props) {
  const panelRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const [step, setStep] = useState<TourStepId>('notes')
  const [note, setNote] = useState<SavedTourNote>({
    body: TOUR_NOTE_BODY,
    tags: [...TOUR_NOTE_TAGS],
  })

  useEffect(() => {
    if (!open) return
    setStep('notes')
    setNote({ body: TOUR_NOTE_BODY, tags: [...TOUR_NOTE_TAGS] })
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

  if (!open) return null

  function goNext() {
    const next = nextTourStep(step)
    if (next) setStep(next)
  }

  function handlePrimary() {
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
      <header className="flex shrink-0 items-start justify-between gap-3 border-b border-ink-200 bg-white px-4 py-3 sm:px-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
            Premium tour
          </p>
          <h1 id={titleId} className="text-base font-semibold text-ink-900">
            {TOUR_STEP_META[step].title}
          </h1>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-2 text-ink-500 hover:bg-ink-100 hover:text-ink-700"
          aria-label="Close demo tour"
        >
          ✕
        </button>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-6">
        <div className="mx-auto w-full max-w-lg">
          {step === 'notes' && (
            <TourNotesStep
              onSave={(saved) => {
                setNote(saved)
                setStep('companion')
              }}
            />
          )}
          {step === 'companion' && <TourCompanionStep note={note} />}
          {step === 'recap' && <TourRecapStep onOpenChemistry={() => setStep('people')} />}
          {step === 'people' && <TourPeopleStep />}
          {step === 'stats' && <TourStatsStep />}
        </div>
      </div>

      <TourCoachDock
        step={step}
        hidePrimary={step === 'notes' || step === 'recap'}
        onPrimary={handlePrimary}
        onSkip={onClose}
      />
    </div>,
    document.body,
  )
}
