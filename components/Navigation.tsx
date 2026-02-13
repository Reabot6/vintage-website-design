'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ShoppingBag } from 'lucide-react'

interface NavigationProps {
  cartCount?: number
  onCartClick?: () => void
}

export function Navigation({ cartCount = 0, onCartClick }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { label: 'Stories', href: '#stories' },
    { label: 'Founder', href: '#founder' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Videos', href: '#videos' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b-2 border-primary">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-12 h-12 relative flex-shrink-0">
            <Image
              src="/logo.png"
              alt="@4thevintagevault"
              fill
              sizes="48px"
              className="object-contain"
              loading="eager"
            />
          </div>
          <span className="font-bodoni font-bold text-foreground text-lg hidden sm:inline hover:text-primary transition-colors">
            Vintage Vault
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="font-lora text-foreground/80 hover:text-primary transition-colors relative group text-sm font-medium"
            >
              {item.label}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Cart and CTA */}
        <div className="flex items-center gap-3">
          {/* Cart Button */}
          <button
            onClick={onCartClick}
            className="relative p-2 hover:bg-primary/20 rounded-lg transition-colors duration-300 group"
          >
            <ShoppingBag size={24} className="text-primary group-hover:scale-110 transition-transform" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Shop Now Button */}
          <button className="hidden sm:block px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:opacity-90 transition-all duration-300 transform hover:scale-105 rounded-lg shadow-lg">
            Shop Now
          </button>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className={`w-6 h-6 text-foreground transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-background border-b-2 border-primary md:hidden">
            <div className="flex flex-col gap-4 p-6">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-lora text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <button className="px-6 py-2 bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:opacity-90 transition-all w-full rounded-lg">
                Shop Now
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
