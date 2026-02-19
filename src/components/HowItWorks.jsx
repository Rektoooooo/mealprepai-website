import { motion } from 'framer-motion'
import { UserCircle, Sparkles, ChefHat, ShoppingBag } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: UserCircle,
    title: 'Set Your Profile',
    description: 'Tell us your dietary preferences, allergies, cooking skill level, and nutrition goals.',
    color: 'brand',
  },
  {
    number: '02',
    icon: Sparkles,
    title: 'AI Generates Your Plan',
    description: 'Our AI creates a personalized 7-day meal plan with balanced nutrition and variety.',
    color: 'accent',
  },
  {
    number: '03',
    icon: ChefHat,
    title: 'Cook with Confidence',
    description: 'Follow step-by-step recipes with nutrition info, prep times, and serving sizes.',
    color: 'amber',
  },
  {
    number: '04',
    icon: ShoppingBag,
    title: 'Shop Smarter',
    description: 'Grab your auto-generated grocery list organized by aisle. In and out, nothing forgotten.',
    color: 'emerald',
  },
]

const colorMap = {
  brand: {
    line: 'bg-brand-400',
    iconBg: 'bg-brand-500/15 border-brand-500/20',
    icon: 'text-brand-400',
    number: 'text-brand-400/20',
    dot: 'bg-brand-400',
  },
  accent: {
    line: 'bg-accent-400',
    iconBg: 'bg-accent-500/15 border-accent-500/20',
    icon: 'text-accent-400',
    number: 'text-accent-400/20',
    dot: 'bg-accent-400',
  },
  amber: {
    line: 'bg-amber-400',
    iconBg: 'bg-amber-500/15 border-amber-500/20',
    icon: 'text-amber-400',
    number: 'text-amber-400/20',
    dot: 'bg-amber-400',
  },
  emerald: {
    line: 'bg-emerald-400',
    iconBg: 'bg-emerald-500/15 border-emerald-500/20',
    icon: 'text-emerald-400',
    number: 'text-emerald-400/20',
    dot: 'bg-emerald-400',
  },
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/[0.04] rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent-400 mb-4">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            From goals to meals in{' '}
            <span className="bg-gradient-to-r from-accent-400 to-brand-400 bg-clip-text text-transparent">
              four steps
            </span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {steps.map((step, i) => {
            const colors = colorMap[step.color]
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                className="relative text-center lg:text-left"
              >
                {/* Connection line (desktop) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+28px)] right-[calc(-50%+28px)] h-[1px]">
                    <div className={`w-full h-full ${colors.line} opacity-20`} />
                    <div className={`absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full ${colors.dot} opacity-40`} />
                  </div>
                )}

                {/* Step number bg */}
                <div className={`text-6xl font-black ${colors.number} select-none leading-none mb-4`}>
                  {step.number}
                </div>

                {/* Icon */}
                <div className={`inline-flex w-14 h-14 rounded-2xl ${colors.iconBg} border items-center justify-center mb-4`}>
                  <step.icon size={24} className={colors.icon} />
                </div>

                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{step.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
