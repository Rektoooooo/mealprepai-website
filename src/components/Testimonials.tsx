import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Sarah K.',
    role: 'Fitness Enthusiast',
    text: 'MealPrepAI completely transformed my meal prep routine. I hit my protein goals every week without even thinking about it.',
    avatar: 'S',
    color: 'bg-brand-400',
  },
  {
    name: 'Marcus J.',
    role: 'Busy Parent',
    text: 'The grocery list feature alone is worth it. I spend half the time at the store and never forget anything anymore.',
    avatar: 'M',
    color: 'bg-amber-400',
  },
  {
    name: 'Emily R.',
    role: 'Health Coach',
    text: 'I recommend this to all my clients. The AI-generated plans are surprisingly accurate and the variety keeps people engaged.',
    avatar: 'E',
    color: 'bg-violet-400',
  },
  {
    name: 'David L.',
    role: 'Home Cook',
    text: 'Finally an app that understands my dietary restrictions. Gluten-free meal planning has never been this easy.',
    avatar: 'D',
    color: 'bg-sky-400',
  },
  {
    name: 'Priya M.',
    role: 'Nutritionist',
    text: 'The macro tracking is incredibly detailed. Progress rings make it satisfying to see how well balanced your day is.',
    avatar: 'P',
    color: 'bg-rose-400',
  },
]

function TestimonialCard({ t, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: i * 0.06 }}
      className="group relative bg-white/[0.05] backdrop-blur-sm rounded-2xl p-6 border border-white/[0.08] hover:border-white/[0.15] hover:bg-white/[0.08] transition-all duration-300"
    >
      {/* Subtle top shimmer line */}
      <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-white/[0.1] to-transparent" />

      <p className="text-sm text-white/70 leading-relaxed mb-6">"{t.text}"</p>
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-xs font-bold text-white shadow-lg`}>
          {t.avatar}
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{t.name}</p>
          <p className="text-xs text-white/30">{t.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-28 lg:py-36 overflow-hidden grain" style={{ background: 'linear-gradient(to bottom, #141210, #1a1816, #141210)' }}>
      {/* Decorative gradient orbs — amber */}
      <div
        className="absolute top-[10%] left-[10%] w-[400px] h-[400px] rounded-full opacity-[0.08]"
        style={{ background: 'radial-gradient(circle, #e8650a, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[10%] right-[10%] w-[350px] h-[350px] rounded-full opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, #f28c38, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Thousands of users love us
          </h2>
          <p className="mt-4 text-lg text-white/30">
            Join the community that&apos;s eating smarter every week.
          </p>
        </motion.div>

        {/* Top row — 3 cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 mb-4 lg:mb-5">
          {testimonials.slice(0, 3).map((t, i) => (
            <TestimonialCard key={t.name} t={t} i={i} />
          ))}
        </div>

        {/* Bottom row — 2 cards centered */}
        <div className="grid sm:grid-cols-2 gap-4 lg:gap-5 max-w-3xl mx-auto">
          {testimonials.slice(3, 5).map((t, i) => (
            <TestimonialCard key={t.name} t={t} i={i + 3} />
          ))}
        </div>
      </div>
    </section>
  )
}
