import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah K.',
    role: 'Fitness Enthusiast',
    text: 'MealPrepAI completely transformed my meal prep routine. I hit my protein goals every week without even thinking about it.',
    stars: 5,
    avatar: 'S',
    color: 'bg-brand-400',
  },
  {
    name: 'Marcus J.',
    role: 'Busy Parent',
    text: 'The grocery list feature alone is worth it. I spend half the time at the store and never forget anything anymore.',
    stars: 5,
    avatar: 'M',
    color: 'bg-accent-400',
  },
  {
    name: 'Emily R.',
    role: 'Health Coach',
    text: 'I recommend this to all my clients. The AI-generated plans are surprisingly accurate and the variety keeps people engaged.',
    stars: 5,
    avatar: 'E',
    color: 'bg-amber-400',
  },
  {
    name: 'David L.',
    role: 'Home Cook',
    text: 'Finally an app that understands my dietary restrictions. Gluten-free meal planning has never been this easy.',
    stars: 5,
    avatar: 'D',
    color: 'bg-rose-400',
  },
  {
    name: 'Priya M.',
    role: 'Nutritionist',
    text: 'The macro tracking is incredibly detailed. Progress rings make it satisfying to see how well balanced your day is.',
    stars: 5,
    avatar: 'P',
    color: 'bg-sky-400',
  },
  {
    name: 'Jake W.',
    role: 'Student',
    text: 'Eating well on a budget used to be impossible. MealPrepAI helps me plan cheap, healthy meals for the whole week.',
    stars: 5,
    avatar: 'J',
    color: 'bg-emerald-400',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 lg:py-36 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-accent-500/[0.04] rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-brand-500/[0.04] rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-accent-400 mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Loved by{' '}
            <span className="bg-gradient-to-r from-accent-400 to-brand-400 bg-clip-text text-transparent">
              real people
            </span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white/[0.03] rounded-2xl p-6 border border-white/[0.06] hover:border-white/[0.1] transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(t.stars)].map((_, j) => (
                  <Star key={j} size={14} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              <p className="text-sm text-white/60 leading-relaxed mb-5">"{t.text}"</p>

              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-xs font-bold text-white`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-white/30">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
