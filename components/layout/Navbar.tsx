'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { Anchor, Map, Settings, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Navbar() {
  const pathname = usePathname()
  const { data: session } = useSession()

  const navLinks = [
    { href: '/dashboard', label: 'Chart', icon: Map },
    { href: '/settings', label: 'Settings', icon: Settings },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-14 border-b border-border bg-surface/90 backdrop-blur-sm">
      <div className="flex items-center justify-between h-full px-4 max-w-screen-2xl mx-auto">
        <Link href={session ? '/dashboard' : '/'} className="flex items-center gap-2">
          <Anchor className="h-6 w-6 text-accent" />
          <span className="font-bold text-lg text-accent">HarborPilot</span>
        </Link>

        {session && (
          <div className="flex items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={cn(
                    'gap-2',
                    pathname === href && 'bg-accent-muted text-accent'
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Button>
              </Link>
            ))}
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 ml-2"
              onClick={() => signOut({ callbackUrl: '/' })}
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </Button>
          </div>
        )}
      </div>
    </nav>
  )
}
