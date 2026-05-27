'use client'

import React from 'react'

type Size = 'sm' | 'md' | 'lg'
type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  iconPosition = 'left',
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const base = [
    'inline-flex items-center justify-center gap-2 font-sans font-medium',
    'tracking-[0.06em] uppercase transition-all duration-150',
    'focus-visible:outline focus-visible:outline-[1.5px] focus-visible:outline-offset-2',
    'focus-visible:outline-[#c8813a] disabled:opacity-40 disabled:cursor-not-allowed',
    'select-none',
  ].join(' ')

  const variants: Record<Variant, string> = {
    primary: [
      'bg-[#c8813a] text-[#0c0b09] border border-[#c8813a]',
      'hover:bg-[#e8973f] hover:border-[#e8973f]',
      'active:bg-[#a36728] shadow-[0_4px_24px_0_rgb(200_129_58/0.25)]',
      'hover:shadow-[0_8px_48px_0_rgb(200_129_58/0.35)]',
    ].join(' '),
    secondary: [
      'bg-[#1e1c18] text-[#f0ebe0] border border-[#2d2b27]',
      'hover:bg-[#252320] hover:border-[#4a4640]',
      'active:bg-[#1e1c18]',
    ].join(' '),
    ghost: [
      'bg-transparent text-[#b0a99e] border border-transparent',
      'hover:bg-[rgba(255,255,255,0.04)] hover:text-[#f0ebe0]',
      'active:bg-[rgba(255,255,255,0.06)]',
    ].join(' '),
    outline: [
      'bg-transparent text-[#f0ebe0] border border-[#4a4640]',
      'hover:border-[#c8813a] hover:text-[#c8813a]',
      'active:bg-[rgba(200,129,58,0.06)]',
    ].join(' '),
    danger: [
      'bg-transparent text-[#e05a4e] border border-[#7a2a24]',
      'hover:bg-[rgba(224,90,78,0.08)] hover:border-[#e05a4e]',
    ].join(' '),
  }

  const sizes: Record<Size, string> = {
    sm: 'h-8 px-4 text-[10px] gap-1.5 rounded-[2px]',
    md: 'h-11 px-6 text-[11px] rounded-[2px]',
    lg: 'h-14 px-8 text-xs rounded-[2px]',
  }

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="inline-block h-4 w-4 animate-spin rounded-full border border-current border-t-transparent" />
      ) : (
        iconPosition === 'left' && icon
      )}
      {children}
      {!loading && iconPosition === 'right' && icon}
    </button>
  )
}
