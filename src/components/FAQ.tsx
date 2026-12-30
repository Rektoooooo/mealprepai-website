import { motion } from 'framer-motion'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    q: 'What is MealPrepAI?',
    a: 'MealPrepAI is an iPhone app that writes a meal plan around your targets, taste and allergies, makes the grocery list for it, and adds up the nutrition of what you eat.',
  },
  {
    q: 'How does the AI write a meal plan?',
    a: 'The app works out your daily calories and macros on your phone. It sends those targets, your diet, allergies, taste and cooking time to Claude, an AI made by Anthropic, which writes the recipes. This happens only after you allow it. Your favorite recipes give it a hint of what you like, and recent recipes are left out so you get something new.',
  },
  {
    q: 'What diets does MealPrepAI support?',
    a: 'Vegetarian, vegan, pescatarian, keto, paleo, gluten-free, dairy-free, lactose-free, halal, kosher, low carb and low fat. You can combine several.',
  },
  {
    q: 'Can I use it with a food allergy?',
    a: 'You can pick common allergies or type in your own, and recipes are checked against them. But recipes are written by AI and can get an ingredient wrong, and no check sees what is in a packet. Always read every label.',
  },
  {
    q: 'Is MealPrepAI free to use?',
    a: 'Making new plans, and having AI write a new meal or replace an ingredient, needs a subscription. The app shows the price before you buy, and you can cancel at any time. Without a subscription you can still set your targets, add your own recipes, and use the plans and grocery lists you already have.',
  },
  {
    q: 'Is MealPrepAI available on Android?',
    a: 'No, MealPrepAI is made for iPhone and needs iOS 26 or later.',
  },
  {
    q: 'Can I swap individual meals in my plan?',
    a: 'Yes. Choose "Swap this meal" to get a new recipe with about the same calories, or pick one of the recipes you already have. You can also replace a single ingredient, and move or remove a meal.',
  },
  {
    q: 'Does MealPrepAI work with Apple Health?',
    a: 'Yes, if you turn it on. The app can fill in your height and weight from Apple Health, and it saves the calories, protein, carbs, fat and fiber of the meals you mark as eaten.',
  },
  {
    q: 'Where do the recipes come from?',
    a: 'They are written for you when you make a plan, with ingredients, steps, times and estimated nutrition. The Recipes tab keeps them, together with the ones you add yourself.',
  },
]

export default function FAQ() {
  return (
    <section id="faq" className="relative py-28 lg:py-36 bg-white overflow-hidden">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-stone-900">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-stone-500">
            Everything you need to know about MealPrepAI.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Accordion type="single" collapsible>
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger className="text-base font-semibold text-stone-900 hover:text-stone-700 py-5 hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-stone-500 leading-relaxed pr-8">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
