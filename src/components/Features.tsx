import { motion } from 'framer-motion'
import { Sparkles, ShoppingCart, Activity, BookOpen } from 'lucide-react'
import PhoneMockup from './PhoneMockup'

const features = [
  {
    title: 'AI-Powered Meal Plans',
    description:
      'An AI writes your plan for 1 to 14 days, around your calories and macros, your diet and allergies, and the time you have to cook.',
    variant: 'plan' as const,
    icon: Sparkles,
  },
  {
    title: 'Smart Grocery Lists',
    description:
      'Made with every plan and sorted by store aisle. Check off items as you shop, add your own, and share the list.',
    variant: 'grocery' as const,
    icon: ShoppingCart,
  },
  {
    title: 'Nutrition Tracking with Macros',
    description:
      'Mark a meal as eaten and see the calories, protein, carbs and fat of your day next to your targets.',
    variant: 'today' as const,
    icon: Activity,
  },
  {
    title: 'Recipes Written for You',
    description:
      'Every recipe comes with amounts, steps, times and nutrition. Swap a meal or an ingredient, keep your favorites, and add recipes of your own.',
    variant: 'recipe' as const,
    icon: BookOpen,
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-28 lg:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900 mb-16 lg:mb-20"
        >
          What does MealPrepAI include?
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, i) => {
            const Icon = feature.icon

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className="rounded-2xl bg-stone-50 border border-stone-200/60 overflow-hidden h-full flex flex-col hover:border-stone-300 transition-colors duration-300">
                  <div className="flex justify-center pt-8 px-8">
                    <PhoneMockup variant={feature.variant} />
                  </div>
                  <div className="p-6 pt-6">
                    <h3 className="text-lg font-bold text-stone-900">{feature.title}</h3>
                    <p className="mt-2 text-sm text-stone-500 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
