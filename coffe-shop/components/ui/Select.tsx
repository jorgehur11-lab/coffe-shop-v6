'use client'

import React from 'react'

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  options: { value: string; label: string }[]
  placeholder?: string
  error?: string
}

export function Select({ label, options, placeholder, error, className = '', id, ...props }: SelectProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#7a7268]"
        >
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={inputId}
          className={[
            'h-11 w-full appearance-none bg-[#1e1c18] border border-[#2d2b27] rounded-[2px]',
            'font-sans text-sm text-[#f0ebe0] px-4 pr-10',
            'transition-colors duration-150',
            'hover:border-[#4a4640]',
            'focus:outline-none focus:border-[#c8813a]',
            error && 'border-[#7a2a24]',
            className,
          ].filter(Boolean).join(' ')}
          {...props}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map(opt => (
            <option key={opt.value} value={opt.value} style={{ background: '#1e1c18' }}>{opt.label}</option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#7a7268]">
          <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
            <path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </div>
      {error && <p className="font-sans text-xs text-[#e05a4e]">{error}</p>}
    </div>
  )
}
