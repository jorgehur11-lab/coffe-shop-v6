import React from 'react'

interface DividerProps {
  label?: string
  className?: string
}

export function Divider({ label, className = '' }: DividerProps) {
  if (label) {
    return (
      <div className={`flex items-center gap-4 ${className}`}>
        <div className="flex-1 h-px bg-[#2d2b27]" />
        <span className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#4a4640]">
          {label}
        </span>
        <div className="flex-1 h-px bg-[#2d2b27]" />
      </div>
    )
  }

  return <hr className={`border-0 border-t border-[#2d2b27] ${className}`} />
}
