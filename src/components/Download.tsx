import { motion } from 'framer-motion'
import { Apple, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export default function Download() {
  return (
    <section id="download" className="relative py-28 lg:py-36 bg-white overflow-hidden">
      <Separator className="absolute top-0 left-0 right-0" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }} className="flex items-center justify-center gap-1 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={28} className="fill-stone-900 text-stone-900" />
          ))}
        </motion.div>

        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, delay: 0.1 }} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900">
          Over 100 5-star ratings
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, delay: 0.15 }} className="mt-4 text-lg text-stone-500">
          4.9 / 5 on the App Store
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, delay: 0.2 }} className="mt-10">
          <Button size="lg" asChild className="h-auto px-8 py-4 rounded-2xl text-base gap-3 font-semibold bg-stone-900 hover:bg-stone-800">
            <a href="https://apps.apple.com/app/id6758867234" target="_blank" rel="noopener noreferrer">
              <Apple size={22} />
              <div className="text-left">
                <p className="text-[10px] font-medium text-white/60 leading-none">Download on the</p>
                <p className="text-sm font-bold leading-tight">App Store</p>
              </div>
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
