import { motion } from 'framer-motion'
import { Apple } from 'lucide-react'
import PhoneMockup from './PhoneMockup'
import { Button } from '@/components/ui/button'

export default function FeatureHighlight() {
  return (
    <section className="relative py-28 lg:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }} className="max-w-lg">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900 leading-tight">
              Track your nutrition with precision
            </h2>
            <p className="mt-6 text-lg text-stone-500 leading-relaxed">
              Beautiful progress rings show your daily intake at a glance. Track calories, protein, carbs, fat, and fiber — all automatically calculated from your meal plan.
            </p>

            <div className="mt-8 flex gap-4">
              {[
                { value: '1,850', label: 'kcal target' },
                { value: '95%', label: 'accuracy' },
                { value: '4.9', label: 'App Store' },
              ].map((stat) => (
                <div key={stat.label} className="flex-1 rounded-xl bg-stone-50 border border-stone-200/60 p-3 text-center">
                  <p className="text-2xl font-extrabold tracking-tight text-stone-900">{stat.value}</p>
                  <p className="text-xs text-stone-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 }} className="mt-8">
              <Button size="lg" asChild className="h-auto px-6 py-3 rounded-xl gap-2 bg-stone-900 hover:bg-stone-800">
                <a href="https://apps.apple.com/app/id6758867234" target="_blank" rel="noopener noreferrer">
                  <Apple size={18} />
                  Download on the App Store
                </a>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.6, delay: 0.1 }} className="flex justify-center lg:justify-end">
            <div className="scale-[0.9] sm:scale-100">
              <PhoneMockup variant="today" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
