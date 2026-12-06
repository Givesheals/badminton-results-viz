const TABS = ['Events', 'Notes', 'People', 'Stats'] as const

type Props = {
  active: (typeof TABS)[number]
}

export function TourTabChrome({ active }: Props) {
  return (
    <div
      role="tablist"
      aria-label="Dashboard sections"
      className="mb-4 inline-flex max-w-full gap-1 overflow-x-auto rounded-xl bg-[#f7f6fa] p-1"
    >
      {TABS.map((tab) => {
        const selected = tab === active
        return (
          <span
            key={tab}
            role="tab"
            aria-selected={selected}
            className={`shrink-0 rounded-lg px-4 py-2 text-sm font-semibold ${
              selected ? 'bg-white text-ink-900 shadow-sm' : 'text-brand-700'
            }`}
          >
            {tab}
          </span>
        )
      })}
    </div>
  )
}
