import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    q: 'What is MealPrepAI?',
    a: 'MealPrepAI is an iOS app that uses artificial intelligence to create personalized weekly meal plans, generate smart grocery lists, and help you track your nutrition — all tailored to your dietary goals and preferences.',
  },
  {
    q: 'How does the AI generate meal plans?',
    a: 'Our AI analyzes your calorie target, macro goals, dietary restrictions, cuisine preferences, and cooking skill level to generate a balanced weekly plan. It learns from your feedback and adjusts future plans accordingly.',
  },
  {
    q: 'What diets does MealPrepAI support?',
    a: 'We support over 15 diet types including keto, vegan, vegetarian, paleo, Mediterranean, gluten-free, dairy-free, low-FODMAP, pescatarian, and more. You can also combine multiple restrictions.',
  },
  {
    q: 'Is MealPrepAI free to use?',
    a: 'MealPrepAI offers a free tier with basic meal planning features. The premium subscription unlocks unlimited AI-generated plans, advanced macro tracking, the full recipe library, and smart grocery lists.',
  },
  {
    q: 'Is MealPrepAI available on Android?',
    a: 'MealPrepAI is currently available on iOS only. We\'re actively developing an Android version — join our waitlist to be notified when it launches.',
  },
  {
    q: 'Can I swap individual meals in my plan?',
    a: 'Absolutely! Tap any meal to get AI-powered alternatives that match your remaining daily macros and calorie budget. You can also lock meals you love so they stay in future plans.',
  },
  {
    q: 'Does MealPrepAI sync with Apple Health?',
    a: 'Yes, MealPrepAI integrates with Apple HealthKit to read your activity data and sync nutrition information, giving you a complete picture of your health in one place.',
  },
  {
    q: 'How many recipes are available?',
    a: 'Our library includes over 2,000 recipes with step-by-step instructions, nutrition breakdowns, and prep time estimates. New recipes are added regularly based on seasonal ingredients and user requests.',
  },
]

function FAQItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-stone-100 last:border-b-0">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-base font-semibold text-stone-900 pr-4 group-hover:text-brand-600 transition-colors">
          {faq.q}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown size={18} className="text-stone-400" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-stone-500 leading-relaxed pr-8">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section id="faq" className="relative py-28 lg:py-36 bg-warm-50 grain overflow-hidden">
      <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-stone-400">
            Everything you need to know about MealPrepAI.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white rounded-2xl border border-stone-100 shadow-[0_1px_3px_rgba(28,25,23,0.04)] px-6 lg:px-8"
        >
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
