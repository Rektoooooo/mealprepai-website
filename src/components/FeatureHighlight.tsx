import { motion } from 'framer-motion'
import { Apple } from 'lucide-react'
import PhoneMockup from './PhoneMockup'
import AppStoreLink from './AppStoreLink'
import { Button } from '@/components/ui/button'
import { APP_STORE_PREFIX } from '@/lib/appStore'

export default function FeatureHighlight() {
  return (
    <section className="relative py-28 lg:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }} className="max-w-lg">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900 leading-tight">
              See your nutrition at a glance
            </h2>
            <p className="mt-6 text-lg text-stone-500 leading-relaxed">
              Your calories, protein, carbs and fat add up as you mark meals as eaten, with nothing to look up or type in. The app also works out your daily targets. They are estimates, not medical advice.
            </p>

            <div className="mt-8 flex gap-4">
              {[
                { value: '1,811', label: 'kcal target' },
                { value: '136 g', label: 'protein target' },
                { value: '204 g', label: 'carbs target' },
              ].map((stat) => (
                <div key={stat.label} className="flex-1 rounded-xl bg-stone-50 border border-stone-200/60 p-3 text-center">
                  <p className="text-2xl font-extrabold tracking-tight text-stone-900">{stat.value}</p>
                  <p className="text-xs text-stone-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>

            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.2 }} className="mt-8">
              <Button size="lg" asChild className="h-auto px-6 py-3 rounded-xl gap-2 bg-stone-900 hover:bg-stone-800">
                <AppStoreLink>
                  <Apple size={18} />
                  {APP_STORE_PREFIX} App Store
                </AppStoreLink>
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
