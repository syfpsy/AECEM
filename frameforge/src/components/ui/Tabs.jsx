export default function Tabs({ tabs, activeTab, onChange }) {
  return (
    <div className="flex border-b border-surface-700">
      {tabs.map(tab => (
        <button
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px bg-transparent cursor-pointer border-l-0 border-r-0 border-t-0 ${
            activeTab === tab.value
              ? 'text-primary-400 border-primary-400'
              : 'text-surface-400 border-transparent hover:text-white'
          }`}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className="ml-1.5 text-xs bg-surface-700 px-1.5 py-0.5 rounded-full">
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
