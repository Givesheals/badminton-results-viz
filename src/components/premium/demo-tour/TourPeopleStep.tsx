import { useEffect, useMemo } from 'react'
import { useDataset } from '../../../context/DatasetContext'
import { DashboardNavigationProvider } from '../../../context/DashboardNavigationContext'
import { buildFilterOptions } from '../../../lib/filterMatches'
import { normalizeDataset } from '../../../lib/matchHistory'
import {
  buildTourNemesisMatches,
  buildTourNemesisRow,
  TOUR_NEMESIS_RANK,
} from '../../../lib/premiumDemoTour'
import { BestWinsSection } from '../../charts/BestWinsSection'
import { OpponentMatchupsSection } from '../../charts/OpponentMatchupsSection'
import { PartnerChemistrySection } from '../../charts/PartnerChemistrySection'
import { PartnerHighlightsSection } from '../../charts/PartnerHighlightsSection'
import { TabSubgroupHeading } from '../../dashboard/DashboardTabs'
import { TourTabChrome } from './TourTabChrome'

export function TourPeopleStep({ onActivity }: { onActivity: () => void }) {
  const { dataset } = useDataset()
  const allMatches = useMemo(
    () => (dataset ? normalizeDataset(dataset) : []),
    [dataset],
  )
  const filterOptions = useMemo(() => buildFilterOptions(allMatches), [allMatches])
  const sectionProps = {
    allMatches,
    filterOptions,
    importedAt: dataset?.importedAt,
  }

  useEffect(() => {
    if (!dataset) onActivity()
  }, [dataset, onActivity])

  if (!dataset) {
    return (
      <div className="rounded-2xl card-frame bg-white p-4 text-sm text-ink-700">
        Upload match history to see the People tab.
      </div>
    )
  }

  return (
    <DashboardNavigationProvider>
      <div className="space-y-5" onClick={onActivity}>
        <TourTabChrome active="People" />

        <div className="space-y-6">
          <TabSubgroupHeading>Who I play against</TabSubgroupHeading>
          <OpponentMatchupsSection
            {...sectionProps}
            pinnedNemesis={{
              row: buildTourNemesisRow(),
              rank: TOUR_NEMESIS_RANK,
              extraMatches: buildTourNemesisMatches(),
              highlightLabel: 'New',
            }}
          />
          <BestWinsSection allMatches={allMatches} />
        </div>

        <div className="space-y-6">
          <TabSubgroupHeading>Who I play with</TabSubgroupHeading>
          <PartnerHighlightsSection {...sectionProps} showBuildStagePicker={false} />
          <PartnerChemistrySection {...sectionProps} maxPartners={8} />
        </div>
      </div>
    </DashboardNavigationProvider>
  )
}
