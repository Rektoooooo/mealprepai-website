import { motion } from 'framer-motion'
import { Brain, Calendar, ShoppingCart, BookOpen, Utensils, TrendingUp } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Plans',
    description: 'Get personalized weekly meal plans tailored to your dietary goals, restrictions, and taste preferences.',
    gradient: 'from-brand-400/20 to-brand-600/5',
    iconBg: 'bg-brand-500/15',
    iconColor: 'text-brand-400',
  },
  {
    icon: Calendar,
    title: '7-Day Meal Calendar',
    description: 'View your entire week at a glance. Breakfast, lunch, dinner, and snacks — all planned and organized.',
    gradient: 'from-accent-400/20 to-accent-600/5',
    iconBg: 'bg-accent-500/15',
    iconColor: 'text-accent-400',
  },
  {
    icon: ShoppingCart,
    title: 'Smart Grocery Lists',
    description: 'Auto-generated shopping lists organized by store aisle. No more forgotten ingredients or impulse buys.',
    gradient: 'from-amber-400/20 to-amber-600/5',
    iconBg: 'bg-amber-500/15',
    iconColor: 'text-amber-400',
  },
  {
    icon: BookOpen,
    title: 'Recipe Library',
    description: 'Browse hundreds of recipes with nutrition info, search by ingredient, and save your favorites.',
    gradient: 'from-rose-400/20 to-rose-600/5',
    iconBg: 'bg-rose-500/15',
    iconColor: 'text-rose-400',
  },
  {
    icon: TrendingUp,
    title: 'Nutrition Tracking',
    description: 'Track calories, protein, carbs, and fat daily. Visual progress rings show how you\'re doing at a glance.',
    gradient: 'from-sky-400/20 to-sky-600/5',
    iconBg: 'bg-sky-500/15',
    iconColor: 'text-sky-400',
  },
  {
    icon: Utensils,
    title: 'Variety Engine',
    description: 'Never eat the same thing twice. Our algorithm ensures diverse meals that keep things exciting.',
    gradient: 'from-emerald-400/20 to-emerald-600/5',
    iconBg: 'bg-emerald-500/15',
    iconColor: 'text-emerald-400',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function Features() {
  return (
    <section id="features" className="relative py-28 lg:py-36">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-surface-950 via-surface-900/50 to-surface-950" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-brand-400 mb-4">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Everything you need to{' '}
            <span className="bg-gradient-to-r from-brand-400 to-accent-400 bg-clip-text text-transparent">
              eat smarter
            </span>
          </h2>
          <p className="mt-5 text-white/40 text-lg leading-relaxed">
            From AI-generated meal plans to smart grocery lists, MealPrepAI handles the hard parts so you can focus on cooking and enjoying your food.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              className={`group relative bg-gradient-to-br ${feature.gradient} rounded-2xl p-6 lg:p-7 border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500 hover:-translate-y-1`}
            >
              {/* Icon */}
              <div className={`w-11 h-11 rounded-xl ${feature.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon size={20} className={feature.iconColor} />
              </div>

              <h3 className="text-base font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
