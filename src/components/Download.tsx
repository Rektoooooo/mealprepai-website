import { motion } from 'framer-motion'
import { Apple } from 'lucide-react'
import AppStoreLink from './AppStoreLink'
import { Button } from '@/components/ui/button'
import { APP_STORE_PREFIX } from '@/lib/appStore'
import { Separator } from '@/components/ui/separator'

export default function Download() {
  return (
    <section id="download" className="relative py-28 lg:py-36 bg-white overflow-hidden">
      <Separator className="absolute top-0 left-0 right-0" />

      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, delay: 0.1 }} className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900">
          Your next week of meals, planned
        </motion.h2>

        <motion.p initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, delay: 0.15 }} className="mt-4 text-lg text-stone-500">
          For iPhone with iOS 26 or later
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5, delay: 0.2 }} className="mt-10">
          <Button size="lg" asChild className="h-auto px-8 py-4 rounded-2xl text-base gap-3 font-semibold bg-stone-900 hover:bg-stone-800">
            <AppStoreLink>
              <Apple size={22} />
              <div className="text-left">
                <p className="text-[10px] font-medium text-white/60 leading-none">{APP_STORE_PREFIX}</p>
                <p className="text-sm font-bold leading-tight">App Store</p>
              </div>
            </AppStoreLink>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
