import React from 'react'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'amber' | 'gold' | 'muted'
  size?: 'sm' | 'md'
  className?: string
}

export function Badge({ children, variant = 'default', size = 'md', className = '' }: BadgeProps) {
  const variants: Record<string, string> = {
    default: 'bg-[#2d2b27] text-[#b0a99e] border border-[#4a4640]',
    amber:   'bg-[rgba(200,129,58,0.12)] text-[#c8813a] border border-[rgba(200,129,58,0.3)]',
    gold:    'bg-[rgba(232,164,40,0.1)] text-[#e8a428] border border-[rgba(232,164,40,0.3)]',
    muted:   'bg-transparent text-[#7a7268] border border-[#2d2b27]',
  }

  const sizes: Record<string, string> = {
    sm: 'px-2 py-0.5 text-[9px]',
    md: 'px-2.5 py-1 text-[10px]',
  }

  return (
    <span
      className={`inline-flex items-center font-sans font-medium uppercase tracking-[0.12em] rounded-[2px] ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  )
}
