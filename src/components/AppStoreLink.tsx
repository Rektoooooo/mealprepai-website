import type { ReactNode } from 'react'
import { APP_STORE_URL, RELEASED } from '@/lib/appStore'
import { cn } from '@/lib/utils'

/** The inside of an App Store button: a link once the app is released, plain text before that. */
export default function AppStoreLink({ className, children, ...rest }: { className?: string; children: ReactNode }) {
  if (!RELEASED) {
    return <span {...rest} className={cn(className, 'pointer-events-none')}>{children}</span>
  }
  return (
    <a {...rest} href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}
