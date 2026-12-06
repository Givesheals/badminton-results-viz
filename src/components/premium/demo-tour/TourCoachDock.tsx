import { TOUR_STEPS, TOUR_STEP_META, tourStepNumber, type TourStepId } from '../../../lib/premiumDemoTour'

type Props = {
  step: TourStepId
  primaryLabel?: string
  primaryDisabled?: boolean
  onPrimary: () => void
  onSkip: () => void
  hidePrimary?: boolean
}

export function TourCoachDock({
  step,
  primaryLabel,
  primaryDisabled = false,
  onPrimary,
  onSkip,
  hidePrimary = false,
}: Props) {
  const meta = TOUR_STEP_META[step]
  const current = tourStepNumber(step)

  return (
    <div className="shrink-0 border-t border-ink-200 bg-white px-4 py-3 sm:px-5">
      <div className="mx-auto flex max-w-lg flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm leading-snug text-ink-800">{meta.coach}</p>
          <p className="shrink-0 text-xs font-semibold tabular-nums text-ink-500">
            {current} / {TOUR_STEPS.length}
          </p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onSkip}
            className="text-sm font-medium text-ink-500 hover:text-ink-800"
          >
            Skip tour
          </button>
          {hidePrimary ? (
            <span className="text-sm text-ink-400">Tap the callout above</span>
          ) : (
            <button
              type="button"
              onClick={onPrimary}
              disabled={primaryDisabled}
              className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-ink-200 disabled:text-ink-500"
            >
              {primaryLabel ?? meta.continueLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
