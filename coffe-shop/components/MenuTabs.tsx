'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Tabs } from '@/components/ui/Tabs'
import { type MenuCategory, categories } from '@/data/menu'

const CATEGORY_COUNTS: Record<MenuCategory, number> = {
  Espresso: 13,
  Filter: 7,
  'Cold Drinks': 9,
  Pastries: 9,
  Sandwiches: 9,
}

const CATEGORY_IDS: Record<MenuCategory, string> = {
  Espresso: 'espresso',
  Filter: 'filter',
  'Cold Drinks': 'cold-drinks',
  Pastries: 'pastries',
  Sandwiches: 'sandwiches',
}

const tabs = categories.map(cat => ({
  id: CATEGORY_IDS[cat],
  label: cat,
  count: CATEGORY_COUNTS[cat],
}))

export function MenuTabs() {
  const [active, setActive] = useState(tabs[0].id)
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    )

    tabs.forEach(tab => {
      const el = document.getElementById(tab.id)
      if (el) observerRef.current?.observe(el)
    })

    return () => observerRef.current?.disconnect()
  }, [])

  const handleTabChange = (id: string) => {
    setActive(id)
    const el = document.getElementById(id)
    if (el) {
      const offset = 120
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <div className="sticky top-16 z-[30] bg-[#141210]/95 backdrop-blur-sm border-b border-[#2d2b27]">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Tabs tabs={tabs} active={active} onChange={handleTabChange} className="border-b-0" />
      </div>
    </div>
  )
}
