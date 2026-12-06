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
    <div className="shrink-0 border-b-2 border-brand-200 bg-brand-50 px-4 py-3.5 shadow-sm sm:px-5 sm:py-4">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">
                Premium tour
              </p>
              <span className="inline-flex items-center rounded-full bg-brand-600 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-white">
                {current} / {TOUR_STEPS.length}
              </span>
            </div>
            <h1 id={titleId} className="mt-1.5 text-base font-semibold leading-snug text-ink-900">
              {meta.title}
            </h1>
            <p className="mt-1 text-[15px] font-medium leading-snug text-ink-800">{coach}</p>
          </div>
          <button
            type="button"
            onClick={onSkip}
            className="shrink-0 rounded-lg p-2 text-ink-500 hover:bg-brand-100 hover:text-ink-800"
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
                className="text-sm font-semibold text-ink-800 hover:text-ink-900"
              >
                Back
              </button>
            ) : null}
            <button
              type="button"
              onClick={onSkip}
              className="text-sm font-medium text-ink-600 hover:text-ink-800"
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
                  ? 'cursor-not-allowed rounded-lg bg-ink-200 px-4 py-2 text-sm font-semibold text-ink-500'
                  : 'rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-700'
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
