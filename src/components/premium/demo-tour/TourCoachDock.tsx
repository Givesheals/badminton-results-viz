import {
  TOUR_STEPS,
  TOUR_STEP_META,
  tourStepNumber,
  type TourStepId,
} from '../../../lib/premiumDemoTour'

type Props = {
  step: TourStepId
  titleId: string
  primaryDisabled?: boolean
  hidePrimary?: boolean
  onPrimary: () => void
  onBack: () => void
  onSkip: () => void
  canGoBack: boolean
  coachOverride?: string
}

export function TourCoachDock({
  step,
  titleId,
  primaryDisabled = false,
  hidePrimary = false,
  onPrimary,
  onBack,
  onSkip,
  canGoBack,
  coachOverride,
}: Props) {
  const meta = TOUR_STEP_META[step]
  const current = tourStepNumber(step)
  const coach = coachOverride ?? meta.coach

  return (
    <div className="shrink-0 border-b border-ink-200 bg-white px-4 py-2.5 sm:px-5">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
              Premium tour · {current} / {TOUR_STEPS.length}
            </p>
            <h1 id={titleId} className="sr-only">
              {meta.title}
            </h1>
            <p className="mt-1 text-sm leading-snug text-ink-800">{coach}</p>
          </div>
          <button
            type="button"
            onClick={onSkip}
            className="shrink-0 rounded-lg p-2 text-ink-500 hover:bg-ink-100 hover:text-ink-700"
            aria-label="Close demo tour"
          >
            ✕
          </button>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {canGoBack ? (
              <button
                type="button"
                onClick={onBack}
                className="text-sm font-medium text-ink-700 hover:text-ink-900"
              >
                Back
              </button>
            ) : null}
            <button
              type="button"
              onClick={onSkip}
              className="text-sm font-medium text-ink-500 hover:text-ink-800"
            >
              {step === 'stats' ? 'No thanks' : 'Skip'}
            </button>
          </div>
          {hidePrimary ? null : (
            <button
              type="button"
              onClick={onPrimary}
              disabled={primaryDisabled}
              className={
                primaryDisabled
                  ? 'cursor-not-allowed rounded-lg bg-ink-200 px-4 py-1.5 text-sm font-semibold text-ink-500'
                  : 'rounded-lg bg-brand-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-brand-700'
              }
            >
              {meta.continueLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
