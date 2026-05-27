import React from 'react'

export function Price({
  amount,
  currency = '£',
  size = 'md',
  className = '',
}: {
  amount: number
  currency?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  const sizes: Record<string, string> = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl',
  }

  return (
    <span className={`font-mono font-medium text-[#c8813a] ${sizes[size]} ${className}`}>
      {currency}{amount.toFixed(2)}
    </span>
  )
}
