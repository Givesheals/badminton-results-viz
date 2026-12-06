import { useEffect, useMemo } from 'react'
import { useDataset } from '../../../context/DatasetContext'
import { DashboardNavigationProvider } from '../../../context/DashboardNavigationContext'
import { buildFilterOptions } from '../../../lib/filterMatches'
import { normalizeDataset } from '../../../lib/matchHistory'
import { CategoryMilestonesSection } from '../../charts/CategoryMilestonesSection'
import { MatchesByDisciplineSection } from '../../charts/MatchesByDisciplineSection'
import { ResultsOverTimeSection } from '../../charts/ResultsOverTimeSection'
import { TournamentProgressionSection } from '../../charts/TournamentProgressionSection'
import { PlayerProfileSection } from '../../dashboard/PlayerProfileSection'
import { SummarySection } from '../../dashboard/SummarySection'
import { TourTabChrome } from './TourTabChrome'

export function TourStatsStep({ onActivity }: { onActivity: () => void }) {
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
        Upload match history to see the Stats tab.
      </div>
    )
  }

  return (
    <DashboardNavigationProvider>
      <div className="space-y-6" onClick={onActivity}>
        <TourTabChrome active="Stats" />
        <SummarySection {...sectionProps} />
        <ResultsOverTimeSection {...sectionProps} />
        <MatchesByDisciplineSection {...sectionProps} />
        <CategoryMilestonesSection {...sectionProps} />
        <TournamentProgressionSection {...sectionProps} showBuildStagePicker={false} />
        <PlayerProfileSection allMatches={allMatches} />
      </div>
    </DashboardNavigationProvider>
  )
}
