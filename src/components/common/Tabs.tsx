type TabValue = 'practice' | 'glossary'

interface TabsProps {
  active: TabValue;
  onChange: (tab: TabValue) => void;
}

function Tabs({ active, onChange }: TabsProps) {
  const tabs: { value: TabValue; label: string }[] = [
    { value: 'practice', label: 'Practice' },
    { value: 'glossary', label: 'Glossary' },
  ]

  return (
    <div className="border-b border-border mb-8">
      <nav className="flex gap-8" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            role="tab"
            aria-selected={active === tab.value}
            aria-controls={`${tab.value}-panel`}
            onClick={() => onChange(tab.value)}
            data-testid={`tab-${tab.value}`}
            className={`
              pb-4 px-1 text-lg font-semibold transition-colors relative
              focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg-primary
              ${
                active === tab.value
                  ? 'text-text-primary'
                  : 'text-text-tertiary hover:text-text-secondary'
              }
            `}
          >
            {tab.label}
            {active === tab.value && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />
            )}
          </button>
        ))}
      </nav>
    </div>
  )
}

export default Tabs
