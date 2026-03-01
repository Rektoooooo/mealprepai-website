const screenshots = {
  today: '/screenshots/dashboard.png',
  plan: '/screenshots/meal-plan.png',
  recipes: '/screenshots/recipes.png',
  generate: '/screenshots/generate.png',
  grocery: '/screenshots/grocery.png',
}

export default function PhoneMockup({ variant = 'today' }) {
  const src = screenshots[variant]
  return (
    <div className="relative group">
      {/* Soft glow behind phone */}
      <div className="absolute -inset-4 bg-brand-400/[0.06] blur-[40px] rounded-full scale-90 group-hover:scale-100 transition-transform duration-700" />

      <img
        src={src}
        alt={`MealPrepAI ${variant} screen`}
        className="relative w-[280px] sm:w-[300px] drop-shadow-[0_20px_60px_rgba(28,25,23,0.25)]"
        loading="lazy"
      />
    </div>
  )
}
