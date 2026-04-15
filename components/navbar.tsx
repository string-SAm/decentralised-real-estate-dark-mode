'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { SignInModal } from './auth/sign-in-modal'
import { usePathname } from 'next/navigation'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from './theme-provider'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      className="focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-full"
    >
      <div className="toggle-track">
        <div className="toggle-thumb">
          {theme === 'dark' ? <Moon className="w-3 h-3 text-blue-600" /> : <Sun className="w-3 h-3 text-amber-500" />}
        </div>
      </div>
    </button>
  )
}

export function Navbar() {
  const [isSignInOpen, setIsSignInOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const isActive = (path: string) => pathname === path

  const navLinks = [
    { href: '/properties', label: 'Properties' },
    { href: '/how-it-works', label: 'How it Works' },
    { href: '/about', label: 'About' },
  ]

  return (
    <nav className="navbar-bg border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold bg-gradient-to-r from-blue-500 to-indigo-400 bg-clip-text text-transparent">
              BlockEstate
            </Link>
          </div>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} className={`nav-link font-medium transition-colors ${isActive(href) ? 'font-semibold' : ''}`}>
                {label}
              </Link>
            ))}
            <ThemeToggle />
            <Button
              variant="outline"
              className="bg-blue-600/90 border-blue-500 hover:bg-blue-700 text-white dark:bg-white/10 dark:border-white/20 dark:hover:bg-white/20"
              onClick={() => setIsSignInOpen(true)}
            >
              Sign In
            </Button>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle />
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="nav-link p-2 rounded-md">
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden section-alt border-t border-white/10 px-4 pt-2 pb-4 space-y-3">
          {navLinks.map(({ href, label }) => (
            <Link key={href} href={href} className={`block nav-link font-medium py-2 ${isActive(href) ? 'font-semibold' : ''}`} onClick={() => setIsMobileMenuOpen(false)}>
              {label}
            </Link>
          ))}
          <Button
            variant="outline"
            className="w-full bg-blue-600/90 border-blue-500 hover:bg-blue-700 text-white dark:bg-white/10 dark:border-white/20 dark:hover:bg-white/20"
            onClick={() => { setIsSignInOpen(true); setIsMobileMenuOpen(false) }}
          >
            Sign In
          </Button>
        </div>
      )}

      <SignInModal isOpen={isSignInOpen} onClose={() => setIsSignInOpen(false)} />
    </nav>
  )
}