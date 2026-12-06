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
}: Props) {
  const meta = TOUR_STEP_META[step]
  const current = tourStepNumber(step)

  return (
    <div className="shrink-0 border-b border-ink-200 bg-white px-4 py-3 sm:px-5">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
              Premium tour
            </p>
            <h1 id={titleId} className="text-base font-semibold text-ink-900">
              {meta.title}
            </h1>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <p className="pr-1 text-xs font-semibold tabular-nums text-ink-500">
              {current} / {TOUR_STEPS.length}
            </p>
            <button
              type="button"
              onClick={onSkip}
              className="rounded-lg p-2 text-ink-500 hover:bg-ink-100 hover:text-ink-700"
              aria-label="Close demo tour"
            >
              ✕
            </button>
          </div>
        </div>

        <dl className="space-y-1.5 text-sm">
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">
              When
            </dt>
            <dd className="text-ink-900">{meta.when}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">
              This screen
            </dt>
            <dd className="text-ink-800">{meta.showing}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-ink-500">
              What to do
            </dt>
            <dd className="font-medium text-ink-900">{meta.action}</dd>
          </div>
        </dl>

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
            ) : (
              <span className="text-sm text-ink-300">Back</span>
            )}
            <button
              type="button"
              onClick={onSkip}
              className="text-sm font-medium text-ink-500 hover:text-ink-800"
            >
              Skip tour
            </button>
          </div>
          {hidePrimary ? null : (
            <button
              type="button"
              onClick={onPrimary}
              disabled={primaryDisabled}
              className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-ink-200 disabled:text-ink-500"
            >
              {meta.continueLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
