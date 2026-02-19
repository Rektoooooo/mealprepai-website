export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-surface-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="text-base font-bold">
                MealPrep<span className="text-brand-400">AI</span>
              </span>
            </a>
            <p className="mt-3 text-sm text-white/30 leading-relaxed max-w-xs">
              AI-powered meal planning that adapts to your goals, preferences, and lifestyle.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-4">Product</h4>
            <ul className="space-y-2.5">
              {['Features', 'How It Works', 'Nutrition', 'Pricing'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(/\s/g, '-')}`} className="text-sm text-white/30 hover:text-white/70 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-4">Company</h4>
            <ul className="space-y-2.5">
              {['About', 'Blog', 'Careers', 'Contact'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-white/30 hover:text-white/70 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-4">Legal</h4>
            <ul className="space-y-2.5">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-white/30 hover:text-white/70 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            &copy; {new Date().getFullYear()} MealPrepAI. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {/* Social links */}
            {[
              { label: 'Twitter', path: 'M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z' },
              { label: 'Instagram', path: 'M12 2.2c3.2 0 3.6 0 4.8.1 3.5.2 5.1 1.8 5.3 5.3.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.2 3.4-1.8 5.1-5.3 5.3-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.5-.2-5.1-1.8-5.3-5.3C2 15.6 2 15.2 2 12s0-3.6.1-4.8C2.3 3.8 3.9 2.2 7.4 2c1.2 0 1.6-.1 4.6-.1zM12 7a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zM17.2 5.5a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4z' },
            ].map((social) => (
              <a key={social.label} href="#" className="text-white/20 hover:text-white/50 transition-colors" aria-label={social.label}>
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
