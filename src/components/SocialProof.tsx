import { motion } from 'framer-motion'
import { Star, Download, Salad, Sparkles } from 'lucide-react'

const stats = [
  { icon: Star, value: '4.9', label: 'App Store Rating', color: 'text-amber-500' },
  { icon: Download, value: '100+', label: 'Downloads', color: 'text-brand-500' },
  { icon: Salad, value: '15+', label: 'Diet Types', color: 'text-emerald-500' },
  { icon: Sparkles, value: '100%', label: 'AI Powered', color: 'text-violet-500' },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

export default function SocialProof() {
  return (
    <section className="relative py-10 lg:py-14 bg-warm-50 border-y border-stone-100">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={itemVariants}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-white border border-stone-100 shadow-[0_2px_8px_rgba(28,25,23,0.06)] flex items-center justify-center flex-shrink-0">
                <stat.icon size={18} className={stat.color} />
              </div>
              <div>
                <p className="text-lg font-extrabold text-stone-900">{stat.value}</p>
                <p className="text-xs text-stone-400">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
