import { motion } from 'framer-motion'
import { Zap, ShieldCheck, Leaf } from 'lucide-react'

const reasons = [
  {
    icon: Zap,
    title: 'Saves You Time',
    description: "No more staring at the fridge wondering what to cook. Get a full week planned in a few minutes with AI.",
  },
  {
    icon: ShieldCheck,
    title: 'Personalized to You',
    description: "Whether you're keto, vegan, gluten-free, or just trying to eat better, every plan starts from your diet, your targets and your taste.",
  },
  {
    icon: Leaf,
    title: 'Reduce Food Waste',
    description: 'The grocery list comes from the recipes of your plan, so you buy what you are going to cook.',
  },
]

export default function WhyChoose() {
  return (
    <section id="why-choose" className="relative py-28 lg:py-36 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.5 }} className="mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900">Why choose MealPrepAI?</h2>
          <p className="mt-5 text-lg text-stone-500">The smartest way to plan, shop, and eat well every single week.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, i) => (
            <motion.div key={reason.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <div className="h-full rounded-2xl bg-stone-50 border border-stone-200/60 p-6 hover:border-stone-300 transition-colors duration-300">
                <div className="w-12 h-12 rounded-xl bg-white border border-stone-200 flex items-center justify-center mb-4">
                  <reason.icon size={22} className="text-stone-700" />
                </div>
                <h3 className="text-lg font-bold text-stone-900">{reason.title}</h3>
                <p className="mt-2 text-sm text-stone-500 leading-relaxed">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
