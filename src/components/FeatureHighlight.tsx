import { motion } from 'framer-motion'
import PhoneMockup from './PhoneMockup'

export default function FeatureHighlight() {
  return (
    <section className="relative py-28 lg:py-36 bg-warm-50 grain overflow-hidden">
      {/* Decorative gradient blobs — amber */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.05]"
        style={{ background: 'radial-gradient(circle, #e8650a, transparent 70%)' }}
      />
      <div
        className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full opacity-[0.04]"
        style={{ background: 'radial-gradient(circle, #f28c38, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="max-w-lg"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-50 border border-brand-200/60 rounded-full text-xs font-bold tracking-wide uppercase text-brand-700 mb-6">
              <span className="w-1.5 h-1.5 bg-brand-500 rounded-full" />
              Nutrition Tracking
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900 leading-tight">
              Track your nutrition{' '}
              <span className="bg-gradient-to-r from-brand-600 to-amber-500 bg-clip-text text-transparent">
                with precision
              </span>
            </h2>
            <p className="mt-6 text-lg text-stone-400 leading-relaxed">
              Beautiful progress rings show your daily intake at a glance. Track calories, protein, carbs, fat, and fiber — all automatically calculated from your meal plan.
            </p>

            {/* Mini stats */}
            <div className="mt-8 flex gap-8">
              {[
                { value: '1,850', label: 'kcal target' },
                { value: '95%', label: 'accuracy' },
                { value: '4.9', label: 'App Store' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-extrabold tracking-tight text-stone-900">{stat.value}</p>
                  <p className="text-xs text-stone-400 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Phone right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="scale-[0.9] sm:scale-100">
              <PhoneMockup variant="today" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
