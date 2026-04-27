const screenshots: Record<string, string> = {
  today: '/screenshots/dashboard.png',
  plan: '/screenshots/meal-plan.png',
  recipes: '/screenshots/recipes.png',
  generate: '/screenshots/generate.png',
  grocery: '/screenshots/grocery.png',
}

export default function PhoneMockup({ variant = 'today' }: { variant?: string }) {
  const src = screenshots[variant]
  return (
    <div className="relative group">
      <div className="absolute -inset-4 bg-primary/[0.06] blur-[40px] rounded-full scale-90 group-hover:scale-100 transition-transform duration-700" />
      <img
        src={src}
        alt={`MealPrepAI ${variant} screen`}
        className="relative w-[280px] sm:w-[300px] drop-shadow-[0_20px_60px_rgba(28,25,23,0.25)]"
        loading="lazy"
      />
    </div>
  )
}
