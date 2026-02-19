import { motion } from 'framer-motion'
import { Apple, ArrowRight } from 'lucide-react'

export default function Download() {
  return (
    <section id="download" className="relative py-28 lg:py-36">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-surface-950 via-brand-950/20 to-surface-950" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-brand-500/[0.08] rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          {/* Big app icon */}
          <div className="inline-flex mb-8">
            <div className="w-20 h-20 rounded-[1.5rem] bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-2xl shadow-brand-500/30">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            Start eating smarter{' '}
            <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
              today
            </span>
          </h2>

          <p className="mt-5 text-white/40 text-lg leading-relaxed max-w-lg mx-auto">
            Download MealPrepAI and get your first personalized meal plan in under 2 minutes. Free to start, no credit card required.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-surface-950 font-semibold rounded-full hover:shadow-2xl hover:shadow-white/10 transition-all duration-300 hover:-translate-y-0.5 group"
            >
              <Apple size={22} />
              <div className="text-left">
                <p className="text-[10px] font-medium text-surface-950/50 leading-none">Download on the</p>
                <p className="text-sm font-bold leading-tight">App Store</p>
              </div>
              <ArrowRight size={16} className="ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-white/25">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
              <span className="text-xs font-medium">Privacy first</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
              <span className="text-xs font-medium">Setup in 2 min</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5" /></svg>
              <span className="text-xs font-medium">Free to start</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
