export default function PhoneMockup() {
  return (
    <div className="relative">
      {/* Glow behind phone */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-500/20 via-accent-500/10 to-transparent blur-[60px] scale-110" />

      {/* Phone frame */}
      <div className="relative w-[280px] sm:w-[300px] h-[580px] sm:h-[620px] rounded-[3rem] bg-gradient-to-b from-white/[0.12] to-white/[0.04] p-[2px] shadow-2xl shadow-black/40">
        <div className="w-full h-full rounded-[2.85rem] bg-surface-900 overflow-hidden relative">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[30px] bg-black rounded-b-2xl z-10" />

          {/* Screen content */}
          <div className="w-full h-full bg-gradient-to-b from-surface-800 to-surface-900 p-5 pt-12 flex flex-col gap-4">
            {/* Status bar */}
            <div className="flex items-center justify-between text-[10px] text-white/40 font-medium px-1">
              <span>9:41</span>
              <div className="flex items-center gap-1">
                <div className="w-4 h-2 border border-white/40 rounded-sm relative">
                  <div className="absolute inset-[1px] right-[2px] bg-brand-400 rounded-[1px]" />
                </div>
              </div>
            </div>

            {/* Greeting */}
            <div>
              <p className="text-[11px] text-white/40 font-medium">Good morning</p>
              <p className="text-base font-bold mt-0.5">Today's Plan</p>
            </div>

            {/* Meal cards */}
            {[
              { time: 'Breakfast', name: 'Greek Yogurt Bowl', cal: 320, color: 'from-amber-500/20 to-orange-500/10', icon: '🌅' },
              { time: 'Lunch', name: 'Chicken Caesar Salad', cal: 480, color: 'from-brand-500/20 to-emerald-500/10', icon: '🥗' },
              { time: 'Dinner', name: 'Salmon & Asparagus', cal: 520, color: 'from-accent-500/20 to-blue-500/10', icon: '🍽' },
            ].map((meal, i) => (
              <div
                key={i}
                className={`bg-gradient-to-r ${meal.color} backdrop-blur-sm rounded-2xl p-3.5 border border-white/[0.06]`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-lg">{meal.icon}</span>
                    <div>
                      <p className="text-[10px] text-white/40 font-medium">{meal.time}</p>
                      <p className="text-xs font-semibold mt-0.5">{meal.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-brand-400">{meal.cal}</p>
                    <p className="text-[9px] text-white/30">kcal</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Macro summary */}
            <div className="bg-white/[0.04] rounded-2xl p-3.5 border border-white/[0.06] mt-auto">
              <p className="text-[10px] text-white/40 font-medium mb-2.5">Daily Progress</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Protein', value: '82g', pct: 72, color: 'bg-brand-400' },
                  { label: 'Carbs', value: '145g', pct: 58, color: 'bg-amber-400' },
                  { label: 'Fat', value: '48g', pct: 65, color: 'bg-accent-400' },
                ].map((macro) => (
                  <div key={macro.label} className="text-center">
                    <p className="text-xs font-bold">{macro.value}</p>
                    <div className="mt-1.5 h-1 bg-white/[0.08] rounded-full overflow-hidden">
                      <div
                        className={`h-full ${macro.color} rounded-full`}
                        style={{ width: `${macro.pct}%` }}
                      />
                    </div>
                    <p className="text-[9px] text-white/30 mt-1">{macro.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
