import { useMemo } from 'react'
import { buildTourRecap, TOUR_NEMESIS_CALLOUT_ID } from '../../../lib/premiumDemoTour'
import { TournamentRecapSection } from '../../dashboard/TournamentRecapSection'

type Props = {
  onOpenCallout: () => void
}

export function TourRecapStep({ onOpenCallout }: Props) {
  const recap = useMemo(() => buildTourRecap(), [])

  return (
    <TournamentRecapSection
      allMatches={[]}
      recapsOverride={[recap]}
      showBuildStagePicker={false}
      includeFictionalFeatureRecap={false}
      buildStage={10}
      highlightCalloutId={TOUR_NEMESIS_CALLOUT_ID}
      onCalloutActivate={onOpenCallout}
    />
  )
}
