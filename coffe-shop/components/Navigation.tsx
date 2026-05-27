'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { ReservationModal } from '@/components/ReservationModal'

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'About', href: '/about' },
]

export default function Navigation() {
  const pathname = usePathname()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-[var(--z-overlay)] flex h-16 items-center px-6 md:px-10 bg-[rgba(20,18,16,0.9)] backdrop-blur-md border-b border-[#1e1c18]">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mr-8 shrink-0">
          <span className="font-display font-black text-lg text-[#f0ebe0] tracking-tight">
            Brew <span className="text-[#c8813a]">&amp;</span> Co.
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8 flex-1">
          {NAV_ITEMS.map(item => (
            <Link
              key={item.label}
              href={item.href}
              className={[
                'font-sans text-[10px] font-medium uppercase tracking-[0.14em] transition-colors duration-150',
                pathname === item.href
                  ? 'text-[#c8813a]'
                  : 'text-[#7a7268] hover:text-[#f0ebe0]',
              ].join(' ')}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:block ml-auto">
          <Button variant="primary" size="sm" onClick={() => setIsModalOpen(true)}>
            Reserve a Table
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden ml-auto text-[#7a7268] hover:text-[#f0ebe0] transition-colors p-1"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle menu"
        >
          {isMobileOpen ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 3l14 14M17 3L3 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {isMobileOpen && (
        <div className="fixed top-16 left-0 right-0 z-[var(--z-overlay)] bg-[#141210] border-b border-[#2d2b27] px-6 py-4 flex flex-col gap-4 md:hidden">
          {NAV_ITEMS.map(item => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setIsMobileOpen(false)}
              className={[
                'font-sans text-sm font-medium uppercase tracking-[0.14em] transition-colors duration-150 py-2',
                pathname === item.href
                  ? 'text-[#c8813a]'
                  : 'text-[#7a7268]',
              ].join(' ')}
            >
              {item.label}
            </Link>
          ))}
          <Button
            variant="primary"
            size="md"
            className="w-full"
            onClick={() => {
              setIsMobileOpen(false)
              setIsModalOpen(true)
            }}
          >
            Reserve a Table
          </Button>
        </div>
      )}

      {isModalOpen && (
        <ReservationModal onClose={() => setIsModalOpen(false)} />
      )}
    </>
  )
}
