import { Link } from 'react-router-dom'
import { Apple } from 'lucide-react'
import AppStoreLink from './AppStoreLink'
import { Button } from '@/components/ui/button'
import { APP_STORE_PREFIX } from '@/lib/appStore'
import { Separator } from '@/components/ui/separator'

export default function Footer() {
  return (
    <footer className="relative border-t border-stone-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand + download */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 group">
              <img src="/app-icon.png" alt="MealPrepAI" className="w-8 h-8 rounded-lg shadow-sm group-hover:shadow-md transition-shadow" />
              <span className="text-base font-bold text-stone-900">
                MealPrepAI
              </span>
            </Link>
            <p className="mt-3 text-sm text-stone-500 leading-relaxed max-w-xs">
              Meal plans, recipes and grocery lists for iPhone.
            </p>
            <Button size="sm" asChild className="mt-4 gap-2 h-auto py-2 px-4 bg-stone-900 hover:bg-stone-800">
              <AppStoreLink>
                <Apple size={14} />
                <div className="text-left">
                  <p className="text-[8px] font-medium opacity-60 leading-none">{APP_STORE_PREFIX}</p>
                  <p className="text-[11px] font-bold leading-tight">App Store</p>
                </div>
              </AppStoreLink>
            </Button>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Privacy Policy', to: '/privacy' },
                { label: 'Terms of Use', to: '/terms' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="text-sm text-stone-500 hover:text-stone-900 transition-colors duration-200">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-4">Company</h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/support" className="text-sm text-stone-500 hover:text-stone-900 transition-colors duration-200">
                  Support
                </Link>
              </li>
              <li>
                <a href="mailto:sebastian.kucera@icloud.com" className="text-sm text-stone-500 hover:text-stone-900 transition-colors duration-200">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-400">
            &copy; {new Date().getFullYear()} MealPrepAI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
