import { Link } from 'react-router-dom'
import { Apple } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative border-t border-stone-100 bg-warm-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand + download */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 group">
              <img
                src="/app-icon.png"
                alt="MealPrepAI"
                className="w-8 h-8 rounded-lg shadow-sm group-hover:shadow-md transition-shadow"
              />
              <span className="text-base font-bold text-stone-900">
                MealPrep<span className="text-brand-600">AI</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-stone-400 leading-relaxed max-w-xs">
              Download MealPrepAI and start eating smarter today.
            </p>
            <a
              href="https://apps.apple.com/app/id6758867234"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-stone-900 text-white text-xs font-semibold rounded-lg hover:bg-stone-800 hover:shadow-lg hover:shadow-stone-900/10 transition-all duration-200"
            >
              <Apple size={14} />
              <div className="text-left">
                <p className="text-[8px] font-medium text-white/60 leading-none">Download on the</p>
                <p className="text-[11px] font-bold leading-tight">App Store</p>
              </div>
            </a>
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
                  <Link to={item.to} className="text-sm text-stone-400 hover:text-stone-700 transition-colors duration-200">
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
                <Link to="/support" className="text-sm text-stone-400 hover:text-stone-700 transition-colors duration-200">
                  Support
                </Link>
              </li>
              <li>
                <a href="mailto:sebastian.kucera@icloud.com" className="text-sm text-stone-400 hover:text-stone-700 transition-colors duration-200">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-stone-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-300">
            &copy; {new Date().getFullYear()} MealPrepAI. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {[
              { label: 'Twitter', path: 'M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z' },
              { label: 'Instagram', path: 'M12 2.2c3.2 0 3.6 0 4.8.1 3.5.2 5.1 1.8 5.3 5.3.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.2 3.4-1.8 5.1-5.3 5.3-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.5-.2-5.1-1.8-5.3-5.3C2 15.6 2 15.2 2 12s0-3.6.1-4.8C2.3 3.8 3.9 2.2 7.4 2c1.2 0 1.6-.1 4.6-.1zM12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zM17.2 5.5a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z' },
            ].map((social) => (
              <a key={social.label} href="#" className="text-stone-300 hover:text-stone-500 transition-colors duration-200" aria-label={social.label}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d={social.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
