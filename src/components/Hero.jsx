import { motion } from 'framer-motion'
import { Apple } from 'lucide-react'
import PhoneMockup from './PhoneMockup'

export default function Hero() {
  return (
    <section className="relative bg-warm-50 pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden grain">
      {/* Gradient mesh blobs — amber */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-[300px] -right-[200px] w-[700px] h-[700px] rounded-full opacity-[0.09]"
          style={{ background: 'radial-gradient(circle, #e8650a, transparent 70%)' }}
        />
        <div
          className="absolute top-[200px] -left-[300px] w-[600px] h-[600px] rounded-full opacity-[0.07]"
          style={{ background: 'radial-gradient(circle, #f28c38, transparent 70%)' }}
        />
        <div
          className="absolute -bottom-[200px] right-[20%] w-[500px] h-[500px] rounded-full opacity-[0.06]"
          style={{ background: 'radial-gradient(circle, #f7b270, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column */}
          <div className="max-w-xl">
            {/* Social proof pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3 mb-8 px-4 py-2 bg-white border border-stone-100 rounded-full shadow-[0_1px_3px_rgba(28,25,23,0.04)]"
            >
              <div className="flex -space-x-2">
                {['bg-brand-200', 'bg-amber-200', 'bg-violet-200', 'bg-sky-200'].map((bg, i) => (
                  <div
                    key={i}
                    className={`w-7 h-7 rounded-full ${bg} border-2 border-white flex items-center justify-center text-[10px] font-bold text-stone-600`}
                  >
                    {['S', 'M', 'E', 'D'][i]}
                  </div>
                ))}
              </div>
              <p className="text-sm text-stone-500">
                Loved by <span className="font-semibold text-stone-900">100+</span> users <span className="text-amber-500">&#9733;</span> 4.9
              </p>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-stone-900"
            >
              Meet MealPrepAI.{' '}
              <br className="hidden sm:block" />
              Your{' '}
              <span className="bg-gradient-to-r from-brand-700 via-brand-500 to-brand-300 bg-clip-text text-transparent">
                AI-powered
              </span>{' '}
              <br className="hidden sm:block" />
              meal planning assistant.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-stone-500 leading-relaxed max-w-md"
            >
              Personalized weekly meal plans, smart grocery lists, and a recipe library that adapts to your goals.
            </motion.p>

            {/* App Store badge */}
            <motion.a
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              href="https://apps.apple.com/app/id6758867234"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-8 px-7 py-4 bg-stone-900 text-white font-semibold rounded-2xl hover:bg-stone-800 hover:shadow-2xl hover:shadow-stone-900/15 hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <Apple size={22} className="group-hover:scale-110 transition-transform" />
              <div className="text-left">
                <p className="text-[10px] font-medium text-white/60 leading-none">Download on the</p>
                <p className="text-sm font-bold leading-tight">App Store</p>
              </div>
            </motion.a>
          </div>

          {/* Right column — overlapping phones */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center lg:justify-end min-h-[500px] sm:min-h-[580px]"
          >
            {/* Amber glow behind phones */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-[0.1]"
              style={{ background: 'radial-gradient(circle, #e8650a, transparent 70%)' }}
            />
            {/* Back phone (offset right and up) */}
            <div className="absolute right-0 sm:right-4 lg:right-0 top-0 scale-[0.75] sm:scale-[0.85] origin-top-right float-delay">
              <PhoneMockup variant="plan" />
            </div>
            {/* Front phone */}
            <div className="relative z-10 left-0 sm:-left-4 lg:left-0 scale-[0.85] sm:scale-[0.95] float">
              <PhoneMockup variant="today" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
