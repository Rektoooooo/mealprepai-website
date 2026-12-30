import { motion } from 'framer-motion'
import { CalendarDays, Salad, ShieldCheck, ShoppingCart } from 'lucide-react'
import { Separator } from '@/components/ui/separator'

const stats = [
  { icon: CalendarDays, value: '1–14', label: 'Days in a plan' },
  { icon: Salad, value: '12', label: 'Diets to combine' },
  { icon: ShieldCheck, value: '9', label: 'Allergies, or type your own' },
  { icon: ShoppingCart, value: '1', label: 'Grocery list with every plan' },
]

const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }
const itemVariants = { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.4 } } }

export default function KeyFacts() {
  return (
    <section className="relative bg-white">
      <Separator />
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-10 lg:py-14">
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat) => (
            <motion.div key={stat.label} variants={itemVariants}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-center flex-shrink-0">
                  <stat.icon size={18} className="text-stone-600" />
                </div>
                <div>
                  <p className="text-lg font-extrabold text-stone-900">{stat.value}</p>
                  <p className="text-xs text-stone-500">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      <Separator />
    </section>
  )
}
