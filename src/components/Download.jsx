import { motion } from 'framer-motion'
import { Apple, Star } from 'lucide-react'

export default function Download() {
  return (
    <section id="download" className="relative py-28 lg:py-36 overflow-hidden grain" style={{ background: 'linear-gradient(135deg, #141210 0%, #1a1816 50%, #141210 100%)' }}>
      {/* Warm ambient gradient orbs */}
      <div
        className="absolute top-[20%] -left-[100px] w-[400px] h-[400px] rounded-full opacity-[0.1]"
        style={{ background: 'radial-gradient(circle, #e8650a, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[20%] -right-[100px] w-[400px] h-[400px] rounded-full opacity-[0.1]"
        style={{ background: 'radial-gradient(circle, #e8650a, transparent 70%)' }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.05]"
        style={{ background: 'radial-gradient(circle, #f28c38, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Stars with warm glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-1.5 mb-8"
        >
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={32} className="fill-amber-400 text-amber-400" style={{ filter: 'drop-shadow(0 2px 10px rgba(251,191,36,0.4))' }} />
          ))}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white"
        >
          Over 100 5-star ratings
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-4 text-lg text-white/50 font-medium"
        >
          <span className="text-amber-400">&#9733;</span> 4.9 / 5 on the App Store
        </motion.p>

        {/* App Store badge — inverted white */}
        <motion.a
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          href="https://apps.apple.com/app/id6758867234"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 mt-10 px-8 py-4 bg-white text-stone-900 font-semibold rounded-2xl hover:bg-white/90 hover:shadow-2xl hover:shadow-white/10 hover:-translate-y-0.5 transition-all duration-300 group"
        >
          <Apple size={22} className="group-hover:scale-110 transition-transform" />
          <div className="text-left">
            <p className="text-[10px] font-medium text-stone-500 leading-none">Download on the</p>
            <p className="text-sm font-bold leading-tight">App Store</p>
          </div>
        </motion.a>
      </div>
    </section>
  )
}
