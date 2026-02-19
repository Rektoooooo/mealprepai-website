import { motion } from 'framer-motion'

const macros = [
  { label: 'Protein', value: 142, unit: 'g', target: 150, color: '#4ade83', trackColor: 'rgba(74, 222, 131, 0.15)' },
  { label: 'Carbs', value: 210, unit: 'g', target: 280, color: '#fbbf24', trackColor: 'rgba(251, 191, 36, 0.15)' },
  { label: 'Fat', value: 58, unit: 'g', target: 75, color: '#c084fc', trackColor: 'rgba(192, 132, 252, 0.15)' },
  { label: 'Fiber', value: 28, unit: 'g', target: 35, color: '#38bdf8', trackColor: 'rgba(56, 189, 248, 0.15)' },
]

function Ring({ value, target, color, trackColor, size = 90, strokeWidth = 6 }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const pct = Math.min(value / target, 1)
  const offset = circumference * (1 - pct)

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={trackColor}
        strokeWidth={strokeWidth}
      />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        whileInView={{ strokeDashoffset: offset }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      />
    </svg>
  )
}

export default function NutritionShowcase() {
  return (
    <section id="nutrition" className="relative py-28 lg:py-36">
      <div className="absolute inset-0 bg-gradient-to-b from-surface-950 via-surface-900/30 to-surface-950" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand-400 mb-4">
              Nutrition Tracking
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Every macro,{' '}
              <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
                every meal
              </span>
            </h2>
            <p className="mt-5 text-white/40 text-lg leading-relaxed max-w-md">
              See your daily calories, protein, carbs, fat, and fiber at a glance.
              Progress rings update in real time as you log meals throughout the day.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4">
              {[
                { stat: '1,320', label: 'Daily kcal target' },
                { stat: '95%', label: 'Plan accuracy' },
                { stat: '200+', label: 'Recipes with macros' },
                { stat: '4.9', label: 'App Store rating' },
              ].map((item) => (
                <div key={item.label} className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.06]">
                  <p className="text-xl font-bold text-brand-400">{item.stat}</p>
                  <p className="text-xs text-white/40 mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Macro rings card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-accent-500/5 to-transparent blur-[40px] rounded-3xl" />

              {/* Card */}
              <div className="relative bg-white/[0.04] backdrop-blur-sm rounded-3xl p-8 border border-white/[0.08]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-white/40">Daily Summary</p>
                    <p className="text-2xl font-bold mt-0.5">1,842 <span className="text-sm font-normal text-white/30">kcal</span></p>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-brand-500/15 border border-brand-500/20">
                    <span className="text-xs font-semibold text-brand-400">On Track</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  {macros.map((macro) => (
                    <div key={macro.label} className="flex flex-col items-center">
                      <div className="relative">
                        <Ring
                          value={macro.value}
                          target={macro.target}
                          color={macro.color}
                          trackColor={macro.trackColor}
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-base font-bold">{macro.value}</span>
                          <span className="text-[10px] text-white/30">{macro.unit}</span>
                        </div>
                      </div>
                      <p className="text-xs text-white/50 mt-2 font-medium">{macro.label}</p>
                      <p className="text-[10px] text-white/25">{macro.value}/{macro.target}{macro.unit}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
