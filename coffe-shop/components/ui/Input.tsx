'use client'

import React from 'react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  hint?: string
  error?: string
  icon?: React.ReactNode
}

export function Input({ label, hint, error, icon, className = '', id, ...props }: InputProps) {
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
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7a7268]">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          className={[
            'h-11 w-full bg-[#1e1c18] border border-[#2d2b27] rounded-[2px]',
            'font-sans text-sm text-[#f0ebe0] placeholder:text-[#4a4640]',
            'transition-colors duration-150',
            'hover:border-[#4a4640]',
            'focus:outline-none focus:border-[#c8813a] focus:shadow-[0_0_0_1px_#c8813a]',
            error && 'border-[#7a2a24] focus:border-[#e05a4e] focus:shadow-[0_0_0_1px_#e05a4e]',
            icon ? 'pl-9 pr-4' : 'px-4',
            className,
          ].filter(Boolean).join(' ')}
          {...props}
        />
      </div>
      {error ? (
        <p className="font-sans text-xs text-[#e05a4e]">{error}</p>
      ) : hint ? (
        <p className="font-sans text-xs text-[#7a7268]">{hint}</p>
      ) : null}
    </div>
  )
}
