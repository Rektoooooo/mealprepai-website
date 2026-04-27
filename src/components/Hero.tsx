import { motion } from 'framer-motion'
import { Apple } from 'lucide-react'
import PhoneMockup from './PhoneMockup'
import { Button } from '@/components/ui/button'

export default function Hero() {
  return (
    <section className="relative bg-white pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column */}
          <div className="max-w-xl">
            {/* Social proof pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-3 rounded-full border border-stone-200 bg-stone-50 py-2 px-4 text-sm">
                <div className="flex -space-x-2">
                  {['bg-stone-300', 'bg-stone-400', 'bg-stone-300', 'bg-stone-400'].map((bg, i) => (
                    <div
                      key={i}
                      className={`w-7 h-7 rounded-full ${bg} border-2 border-white flex items-center justify-center text-[10px] font-bold text-white`}
                    >
                      {['S', 'M', 'E', 'D'][i]}
                    </div>
                  ))}
                </div>
                <p className="text-sm text-stone-500">
                  Loved by <span className="font-semibold text-stone-900">100+</span> users
                </p>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-stone-900"
            >
              Your AI-Powered
              <br />
              Meal Planning
              <br />
              Assistant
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

            {/* App Store CTA */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8"
            >
              <Button size="lg" asChild className="h-auto px-7 py-4 rounded-2xl text-base gap-3 bg-stone-900 hover:bg-stone-800">
                <a
                  href="https://apps.apple.com/app/id6758867234"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Apple size={22} />
                  <div className="text-left">
                    <p className="text-[10px] font-medium text-white/60 leading-none">Download on the</p>
                    <p className="text-sm font-bold leading-tight">App Store</p>
                  </div>
                </a>
              </Button>
            </motion.div>
          </div>

          {/* Right column — overlapping phones */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center lg:justify-end min-h-[500px] sm:min-h-[580px]"
          >
            {/* Back phone (offset right and up) */}
            <div className="absolute right-0 sm:right-4 lg:right-0 top-0 scale-[0.75] sm:scale-[0.85] origin-top-right">
              <PhoneMockup variant="plan" />
            </div>
            {/* Front phone */}
            <div className="relative z-10 left-0 sm:-left-4 lg:left-0 scale-[0.85] sm:scale-[0.95]">
              <PhoneMockup variant="today" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
