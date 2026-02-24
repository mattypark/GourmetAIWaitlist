'use client'

interface PhoneMockupProps {
  variant?: 'library' | 'script' | 'calendar'
}

function LibraryScreen() {
  return (
    <div className="p-4 text-left text-[10px] leading-tight">
      {/* Status bar */}
      <div className="flex justify-between items-center mb-4 text-[8px] text-ink-tertiary">
        <span>9:41</span>
        <div className="flex gap-1 items-center">
          <div className="w-3 h-1.5 border border-ink-tertiary rounded-[1px]">
            <div className="w-2 h-full bg-ink-tertiary rounded-[0.5px]" />
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-200 to-emerald-400" />
          <span className="font-semibold text-xs text-ink">Your ingredients</span>
        </div>
        <div className="flex gap-2 text-ink-tertiary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-4">
        {['All', 'Recent', 'Saved', 'Favorites'].map((tab, i) => (
          <span
            key={tab}
            className={`px-2.5 py-1 rounded-full text-[8px] ${
              i === 0 ? 'bg-ink text-white' : 'bg-gray-100 text-ink-secondary'
            }`}
          >
            {tab}
          </span>
        ))}
      </div>

      {/* Categories */}
      <p className="text-[9px] font-semibold text-ink mb-2">Categories</p>
      <div className="grid grid-cols-2 gap-2 mb-4">
        {[
          { name: 'Quick meals', color: 'bg-amber-100' },
          { name: 'Weeknight', color: 'bg-blue-100' },
          { name: 'Healthy', color: 'bg-emerald-100' },
          { name: 'Comfort food', color: 'bg-rose-100' },
        ].map((col) => (
          <div key={col.name} className="flex items-center gap-1.5 p-2 rounded-lg bg-gray-50">
            <div className={`w-5 h-5 rounded ${col.color}`} />
            <span className="text-[8px] text-ink">{col.name}</span>
          </div>
        ))}
      </div>

      {/* Recent scans */}
      <p className="text-[9px] font-semibold text-ink mb-2">Recent scans</p>
      <div className="space-y-2.5">
        {[
          { name: 'Tuesday fridge scan', detail: '12 ingredients' },
          { name: 'Pantry restock', detail: '8 items found' },
          { name: 'Weekend groceries', detail: '15 ingredients' },
        ].map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-emerald-50" />
              <div>
                <p className="text-[8px] text-ink leading-tight">{item.name}</p>
                <p className="text-[6px] text-ink-faint">{item.detail} &middot; just now</p>
              </div>
            </div>
            <span className="text-ink-faint">&middot;&middot;&middot;</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ScriptScreen() {
  return (
    <div className="p-4 text-left text-[10px] leading-tight">
      {/* Status bar */}
      <div className="flex justify-between items-center mb-4 text-[8px] text-ink-tertiary">
        <span>9:41</span>
        <div className="flex gap-1 items-center">
          <div className="w-3 h-1.5 border border-ink-tertiary rounded-[1px]">
            <div className="w-2 h-full bg-ink-tertiary rounded-[0.5px]" />
          </div>
        </div>
      </div>

      {/* Close button */}
      <div className="flex items-center gap-2 mb-3">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>
        <span className="text-[7px] text-ink-faint">Recipe: One-Pan Lemon Chicken</span>
      </div>

      {/* Tags */}
      <div className="flex gap-1.5 mb-3">
        <span className="px-2 py-0.5 rounded-full bg-gray-100 text-[7px] text-ink-secondary">30 min</span>
        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-[7px] text-emerald-700">Easy</span>
      </div>

      {/* Title */}
      <h3 className="text-xs font-semibold text-ink mb-1 leading-snug">
        One-Pan Lemon Herb Chicken
      </h3>
      <p className="text-[7px] text-ink-faint mb-2">from AllRecipes &middot; 4 servings</p>

      {/* Ingredients preview */}
      <p className="text-[8px] font-semibold text-ink mb-1.5">Ingredients</p>
      <div className="space-y-1 text-[8px] text-ink-secondary mb-3">
        <p>&bull; 4 chicken thighs (detected)</p>
        <p>&bull; 2 lemons, juiced (detected)</p>
        <p>&bull; 3 cloves garlic, minced</p>
        <p>&bull; Fresh rosemary &amp; thyme</p>
      </div>

      {/* Steps preview */}
      <p className="text-[8px] font-semibold text-ink mb-1.5">Steps</p>
      <div className="space-y-1.5 text-[8px] text-ink-secondary leading-relaxed">
        <p>1. Preheat oven to 425&deg;F. Season chicken with salt and pepper.</p>
        <p>2. Whisk lemon juice, olive oil, garlic, and herbs in a bowl.</p>
        <p>3. Arrange chicken in a single layer on a sheet pan. Pour sauce over top.</p>
      </div>
    </div>
  )
}

function CalendarScreen() {
  return (
    <div className="p-4 text-left text-[10px] leading-tight">
      {/* Status bar */}
      <div className="flex justify-between items-center mb-4 text-[8px] text-ink-tertiary">
        <span>9:41</span>
        <div className="flex gap-1 items-center">
          <div className="w-3 h-1.5 border border-ink-tertiary rounded-[1px]">
            <div className="w-2 h-full bg-ink-tertiary rounded-[0.5px]" />
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="font-semibold text-xs text-ink">This week</span>
        <div className="flex gap-3 text-ink-tertiary">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m19 7-7 7-7-7"/></svg>
        </div>
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1 mb-1 text-center">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
          <span key={i} className="text-[7px] text-ink-faint">{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center mb-4">
        {[10, 11, 12, 13, 14, 15, 16].map((d) => (
          <div
            key={d}
            className={`w-5 h-5 flex items-center justify-center rounded-full text-[8px] ${
              d === 13 ? 'bg-ink text-white' : 'text-ink-secondary'
            }`}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex gap-3 mb-4 text-[7px]">
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-ink-secondary">Cooked</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          <span className="text-ink-secondary">Skipped</span>
        </div>
      </div>

      {/* Meal list */}
      <div className="space-y-2">
        {[
          { text: 'lemon herb chicken', done: true },
          { text: 'pasta primavera', done: true },
          { text: 'thai basil stir fry', done: true },
          { text: 'avocado toast bowl', done: false },
        ].map((task) => (
          <div key={task.text} className="flex items-center justify-between py-1">
            <span className="text-[8px] text-ink-secondary">{task.text}</span>
            {task.done ? (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="3"><path d="M20 6 9 17l-5-5"/></svg>
            ) : (
              <div className="w-2.5 h-2.5 rounded-full border border-ink-faint" />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export function PhoneMockup({ variant = 'library' }: PhoneMockupProps) {
  const screens = {
    library: <LibraryScreen />,
    script: <ScriptScreen />,
    calendar: <CalendarScreen />,
  }

  return (
    <div className="relative">
      {/* Phone frame */}
      <div className="relative bg-white rounded-[2rem] border border-gray-200 shadow-[0_8px_40px_rgba(0,0,0,0.08)] overflow-hidden">
        {/* Dynamic Island */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[60px] h-[18px] bg-black rounded-full z-10" />

        {/* Screen */}
        <div className="bg-white aspect-[9/19.5] overflow-hidden pt-8">
          {screens[variant]}
        </div>

        {/* Home indicator */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-[80px] h-[3px] bg-ink/20 rounded-full" />
      </div>

      {/* Soft shadow underneath */}
      <div className="absolute -bottom-4 left-[10%] right-[10%] h-8 bg-black/5 blur-xl rounded-full" />
    </div>
  )
}
