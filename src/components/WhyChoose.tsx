import { motion } from 'framer-motion'
import { Zap, ShieldCheck, Leaf } from 'lucide-react'

const reasons = [
  {
    icon: Zap,
    title: 'Saves You Time',
    description: 'No more staring at the fridge wondering what to cook. Get a full week planned in seconds with AI.',
    gradient: 'from-amber-400 to-orange-500',
    bg: 'bg-amber-50',
  },
  {
    icon: ShieldCheck,
    title: 'Personalized to You',
    description: 'Whether you\'re keto, vegan, gluten-free, or just trying to eat better — plans adapt to your exact needs.',
    gradient: 'from-brand-400 to-brand-600',
    bg: 'bg-brand-50',
  },
  {
    icon: Leaf,
    title: 'Reduce Food Waste',
    description: 'Smart grocery lists mean you only buy what you need. No more forgotten vegetables going bad in the fridge.',
    gradient: 'from-emerald-400 to-teal-500',
    bg: 'bg-emerald-50',
  },
]

export default function WhyChoose() {
  return (
    <section id="why-choose" className="relative py-28 lg:py-36 bg-warm-100 grain overflow-hidden">
      {/* Decorative blob — amber */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-[0.04]"
        style={{ background: 'radial-gradient(ellipse, #e8650a, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900">
            Why choose MealPrepAI?
          </h2>
          <p className="mt-5 text-lg text-stone-400">
            The smartest way to plan, shop, and eat well every single week.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-white rounded-2xl p-8 border border-stone-100 hover:border-stone-200 hover:shadow-xl hover:shadow-stone-200/60 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Colored top-border accent on hover */}
              <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${reason.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              {/* Icon with gradient bg */}
              <div className={`w-12 h-12 rounded-xl ${reason.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <reason.icon size={22} className="text-stone-700" />
              </div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">{reason.title}</h3>
              <p className="text-sm text-stone-400 leading-relaxed">{reason.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
