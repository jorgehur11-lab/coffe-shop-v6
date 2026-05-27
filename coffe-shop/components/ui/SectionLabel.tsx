import React from 'react'

interface SectionLabelProps {
  children: React.ReactNode
  accent?: boolean
  className?: string
}

export function SectionLabel({ children, accent = false, className = '' }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span className={`h-px w-6 ${accent ? 'bg-[#c8813a]' : 'bg-[#4a4640]'}`} />
      <span
        className={`font-sans text-[10px] font-medium uppercase tracking-[0.2em] ${
          accent ? 'text-[#c8813a]' : 'text-[#7a7268]'
        }`}
      >
        {children}
      </span>
    </div>
  )
}
