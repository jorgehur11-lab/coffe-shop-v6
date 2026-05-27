'use client'

import React from 'react'

interface Tab {
  id: string
  label: string
  count?: number
}

interface TabsProps {
  tabs: Tab[]
  active: string
  onChange: (id: string) => void
  className?: string
}

export function Tabs({ tabs, active, onChange, className = '' }: TabsProps) {
  return (
    <div className={`flex items-center gap-0 border-b border-[#2d2b27] overflow-x-auto ${className}`}>
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={[
            'relative flex items-center gap-2 px-5 py-3.5 whitespace-nowrap',
            'font-sans text-[10px] font-medium uppercase tracking-[0.14em]',
            'transition-colors duration-150',
            'focus-visible:outline-none',
            active === tab.id
              ? 'text-[#f0ebe0]'
              : 'text-[#7a7268] hover:text-[#b0a99e]',
          ].join(' ')}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className="font-mono text-[9px] text-[#4a4640]">{tab.count}</span>
          )}
          {active === tab.id && (
            <span className="absolute bottom-0 left-0 right-0 h-px bg-[#c8813a]" />
          )}
        </button>
      ))}
    </div>
  )
}
