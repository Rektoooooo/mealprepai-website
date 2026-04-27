import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah K.',
    role: 'Fitness Enthusiast',
    text: 'MealPrepAI completely transformed my meal prep routine. I hit my protein goals every week without even thinking about it.',
    avatar: 'S',
    rating: 5,
  },
  {
    name: 'Marcus J.',
    role: 'Busy Parent',
    text: 'The grocery list feature alone is worth it. I spend half the time at the store and never forget anything anymore.',
    avatar: 'M',
    rating: 5,
  },
  {
    name: 'Emily R.',
    role: 'Health Coach',
    text: 'I recommend this to all my clients. The AI-generated plans are surprisingly accurate and the variety keeps people engaged.',
    avatar: 'E',
    rating: 5,
  },
  {
    name: 'David L.',
    role: 'Home Cook',
    text: 'Finally an app that understands my dietary restrictions. Gluten-free meal planning has never been this easy.',
    avatar: 'D',
    rating: 4,
  },
  {
    name: 'Priya M.',
    role: 'Nutritionist',
    text: 'The macro tracking is incredibly detailed. Progress rings make it satisfying to see how well balanced your day is.',
    avatar: 'P',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 lg:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }} className="mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900">
            Loved by hundreds of users
          </h2>
          <p className="mt-4 text-lg text-stone-500">
            Join the community that's eating smarter every week.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <div className="h-full rounded-2xl bg-stone-50 border border-stone-200/60 p-6 hover:border-stone-300 transition-colors duration-300">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} className={j < t.rating ? 'fill-stone-900 text-stone-900' : 'text-stone-300'} />
                  ))}
                </div>
                <p className="text-sm text-stone-600 leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-stone-200 flex items-center justify-center text-xs font-bold text-stone-600">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-stone-900">{t.name}</p>
                    <p className="text-xs text-stone-500">{t.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {testimonials.slice(3, 5).map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: (i + 3) * 0.06 }}
            >
              <div className="h-full rounded-2xl bg-stone-50 border border-stone-200/60 p-6 hover:border-stone-300 transition-colors duration-300">
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} className={j < t.rating ? 'fill-stone-900 text-stone-900' : 'text-stone-300'} />
                  ))}
                </div>
                <p className="text-sm text-stone-600 leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-stone-200 flex items-center justify-center text-xs font-bold text-stone-600">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-stone-900">{t.name}</p>
                    <p className="text-xs text-stone-500">{t.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
