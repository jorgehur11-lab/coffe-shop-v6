/**
 * SUR01 Component Library
 * Next.js 16 / React 19 / TypeScript / Tailwind CSS v4
 *
 * Copy individual components into app/components/ as needed.
 * All components are self-contained with inline Tailwind classes.
 */

'use client'

import React from 'react'

// ─── Types ─────────────────────────────────────────────────────────────────

type Size = 'sm' | 'md' | 'lg'
type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger'

// ─── Button ────────────────────────────────────────────────────────────────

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

// ─── Badge ─────────────────────────────────────────────────────────────────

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

// ─── Card ──────────────────────────────────────────────────────────────────

interface CardProps {
  children: React.ReactNode
  hover?: boolean
  accent?: boolean
  className?: string
  onClick?: () => void
}

export function Card({ children, hover = false, accent = false, className = '', onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={[
        'relative overflow-hidden bg-[#1e1c18] border border-[#2d2b27] rounded-[2px]',
        'transition-all duration-250',
        hover && 'cursor-pointer hover:bg-[#252320] hover:border-[#4a4640] hover:shadow-[0_8px_32px_0_rgb(0_0_0/0.7)]',
        accent && 'border-t-[#c8813a] border-t-2',
        className,
      ].filter(Boolean).join(' ')}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`px-6 pt-6 pb-4 border-b border-[#2d2b27] ${className}`}>
      {children}
    </div>
  )
}

export function CardBody({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <div className={`px-6 py-5 ${className}`}>{children}</div>
}

export function CardFooter({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`px-6 py-4 border-t border-[#2d2b27] ${className}`}>
      {children}
    </div>
  )
}

// ─── Menu Item Card ────────────────────────────────────────────────────────
// Primary product card for the menu grid

interface MenuItemCardProps {
  name: string
  origin?: string
  description: string
  price: number
  tag?: string
  imageUrl?: string
  onAdd?: () => void
}

export function MenuItemCard({
  name,
  origin,
  description,
  price,
  tag,
  imageUrl,
  onAdd,
}: MenuItemCardProps) {
  return (
    <Card hover className="group flex flex-col">
      {imageUrl && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={imageUrl}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1e1c18] via-transparent to-transparent" />
          {tag && (
            <div className="absolute top-3 left-3">
              <Badge variant="gold">{tag}</Badge>
            </div>
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          {origin && (
            <p className="mb-1 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#7a7268]">
              {origin}
            </p>
          )}
          <h3 className="font-display text-lg font-bold text-[#f0ebe0] leading-tight">
            {name}
          </h3>
        </div>
        <p className="flex-1 text-sm leading-relaxed text-[#7a7268]">{description}</p>
        <div className="flex items-center justify-between pt-2 border-t border-[#2d2b27]">
          <span className="font-mono text-base font-medium text-[#c8813a]">
            ${price.toFixed(2)}
          </span>
          <Button variant="outline" size="sm" onClick={onAdd}>
            Add
          </Button>
        </div>
      </div>
    </Card>
  )
}

// ─── Input ─────────────────────────────────────────────────────────────────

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

// ─── Textarea ──────────────────────────────────────────────────────────────

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  hint?: string
  error?: string
}

export function Textarea({ label, hint, error, className = '', id, ...props }: TextareaProps) {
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
      <textarea
        id={inputId}
        className={[
          'w-full min-h-[100px] bg-[#1e1c18] border border-[#2d2b27] rounded-[2px]',
          'font-sans text-sm text-[#f0ebe0] placeholder:text-[#4a4640]',
          'px-4 py-3 resize-y transition-colors duration-150',
          'hover:border-[#4a4640]',
          'focus:outline-none focus:border-[#c8813a] focus:shadow-[0_0_0_1px_#c8813a]',
          error && 'border-[#7a2a24]',
          className,
        ].filter(Boolean).join(' ')}
        {...props}
      />
      {error ? (
        <p className="font-sans text-xs text-[#e05a4e]">{error}</p>
      ) : hint ? (
        <p className="font-sans text-xs text-[#7a7268]">{hint}</p>
      ) : null}
    </div>
  )
}

// ─── Select ────────────────────────────────────────────────────────────────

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
            <option key={opt.value} value={opt.value}>{opt.label}</option>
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

// ─── Divider ───────────────────────────────────────────────────────────────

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

// ─── Label ─────────────────────────────────────────────────────────────────

export function Label({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#7a7268] ${className}`}>
      {children}
    </span>
  )
}

// ─── Heading ───────────────────────────────────────────────────────────────

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4'

interface HeadingProps {
  as?: HeadingLevel
  size?: '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'
  children: React.ReactNode
  serif?: boolean
  className?: string
}

export function Heading({
  as: Tag = 'h2',
  size = 'lg',
  serif = false,
  children,
  className = '',
}: HeadingProps) {
  const sizes: Record<string, string> = {
    '2xs': 'text-sm',
    xs:   'text-base',
    sm:   'text-xl',
    md:   'text-2xl',
    lg:   'text-3xl',
    xl:   'text-4xl',
    '2xl':'text-5xl',
    '3xl':'text-7xl',
  }

  const trackings: Record<string, string> = {
    '2xs': 'tracking-tight',
    xs:   'tracking-tight',
    sm:   '-tracking-tight',
    md:   'tracking-tight',
    lg:   '-tracking-tight',
    xl:   '-tracking-tighter',
    '2xl':'-tracking-tighter',
    '3xl':'-tracking-tightest',
  }

  return (
    <Tag
      className={[
        serif ? 'font-display font-black' : 'font-serif font-bold',
        'text-[#f0ebe0] leading-tight',
        sizes[size],
        trackings[size],
        className,
      ].join(' ')}
    >
      {children}
    </Tag>
  )
}

// ─── Skeleton ──────────────────────────────────────────────────────────────

export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div
      className={`animate-pulse rounded-[2px] bg-[#252320] ${className}`}
      style={{
        backgroundImage: 'linear-gradient(90deg, #252320 25%, #2d2b27 50%, #252320 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
      }}
    />
  )
}

// ─── Toast ─────────────────────────────────────────────────────────────────

interface ToastProps {
  message: string
  type?: 'default' | 'success' | 'error'
  onDismiss?: () => void
}

export function Toast({ message, type = 'default', onDismiss }: ToastProps) {
  const accent: Record<string, string> = {
    default: 'border-l-[#c8813a]',
    success: 'border-l-[#5a9e6f]',
    error:   'border-l-[#e05a4e]',
  }

  return (
    <div
      className={[
        'flex items-center gap-4 bg-[#1e1c18] border border-[#2d2b27] border-l-2 rounded-[2px]',
        'px-5 py-4 shadow-[0_8px_32px_0_rgb(0_0_0/0.8)]',
        'min-w-[280px] max-w-[400px]',
        accent[type],
      ].join(' ')}
    >
      <p className="flex-1 font-sans text-sm text-[#f0ebe0]">{message}</p>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className="text-[#7a7268] hover:text-[#f0ebe0] transition-colors"
          aria-label="Dismiss"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      )}
    </div>
  )
}

// ─── Nav ───────────────────────────────────────────────────────────────────

interface NavItem {
  label: string
  href: string
  active?: boolean
}

interface NavProps {
  items: NavItem[]
  logo?: React.ReactNode
  cta?: React.ReactNode
}

export function Nav({ items, logo, cta }: NavProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-[var(--z-overlay)] flex h-16 items-center px-6 md:px-10 bg-[rgba(20,18,16,0.85)] backdrop-blur-md border-b border-[#1e1c18]">
      <div className="flex flex-1 items-center gap-10">
        {logo && <div className="mr-2">{logo}</div>}
        <div className="hidden md:flex items-center gap-8">
          {items.map(item => (
            <a
              key={item.label}
              href={item.href}
              className={[
                'font-sans text-[10px] font-medium uppercase tracking-[0.14em] transition-colors duration-150',
                item.active
                  ? 'text-[#c8813a]'
                  : 'text-[#7a7268] hover:text-[#f0ebe0]',
              ].join(' ')}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
      {cta && <div>{cta}</div>}
    </nav>
  )
}

// ─── Section Label ─────────────────────────────────────────────────────────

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

// ─── Price Tag ─────────────────────────────────────────────────────────────

export function Price({
  amount,
  currency = '$',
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

// ─── Quantity Stepper ──────────────────────────────────────────────────────

interface StepperProps {
  value: number
  min?: number
  max?: number
  onChange: (value: number) => void
}

export function Stepper({ value, min = 0, max = 99, onChange }: StepperProps) {
  return (
    <div className="flex items-center gap-0 border border-[#2d2b27] rounded-[2px] overflow-hidden">
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="h-9 w-9 flex items-center justify-center text-[#7a7268] hover:bg-[#252320] hover:text-[#f0ebe0] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        aria-label="Decrease"
      >
        <svg width="12" height="2" viewBox="0 0 12 2" fill="none">
          <path d="M1 1h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>
      <span className="h-9 w-9 flex items-center justify-center font-mono text-sm text-[#f0ebe0] border-x border-[#2d2b27]">
        {value}
      </span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="h-9 w-9 flex items-center justify-center text-[#7a7268] hover:bg-[#252320] hover:text-[#f0ebe0] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        aria-label="Increase"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      </button>
    </div>
  )
}

// ─── Tabs ──────────────────────────────────────────────────────────────────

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
    <div className={`flex items-center gap-0 border-b border-[#2d2b27] ${className}`}>
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={[
            'relative flex items-center gap-2 px-5 py-3.5',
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

// ─── Order Summary Card ────────────────────────────────────────────────────

interface OrderLine {
  id: string
  name: string
  quantity: number
  price: number
  note?: string
}

interface OrderSummaryProps {
  lines: OrderLine[]
  onCheckout?: () => void
  loading?: boolean
}

export function OrderSummary({ lines, onCheckout, loading }: OrderSummaryProps) {
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0)
  const tax = subtotal * 0.08
  const total = subtotal + tax

  return (
    <Card className="w-full">
      <CardHeader>
        <SectionLabel accent>Your Order</SectionLabel>
      </CardHeader>
      <CardBody className="flex flex-col gap-0 py-0">
        {lines.length === 0 ? (
          <p className="py-8 text-center font-sans text-sm text-[#4a4640]">Nothing here yet.</p>
        ) : (
          lines.map((line, i) => (
            <div key={line.id}>
              <div className="flex items-start justify-between gap-4 py-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-[#7a7268]">{line.quantity}×</span>
                    <span className="font-sans text-sm text-[#f0ebe0]">{line.name}</span>
                  </div>
                  {line.note && (
                    <p className="mt-1 font-sans text-xs text-[#4a4640]">{line.note}</p>
                  )}
                </div>
                <Price amount={line.price * line.quantity} size="sm" />
              </div>
              {i < lines.length - 1 && <Divider />}
            </div>
          ))
        )}
      </CardBody>
      {lines.length > 0 && (
        <CardFooter className="flex flex-col gap-3">
          <div className="flex flex-col gap-2">
            <div className="flex justify-between">
              <Label>Subtotal</Label>
              <Price amount={subtotal} size="sm" />
            </div>
            <div className="flex justify-between">
              <Label>Tax (8%)</Label>
              <span className="font-mono text-sm text-[#7a7268]">${tax.toFixed(2)}</span>
            </div>
            <Divider className="my-1" />
            <div className="flex justify-between items-center">
              <span className="font-sans text-sm font-medium uppercase tracking-[0.1em] text-[#f0ebe0]">Total</span>
              <Price amount={total} size="lg" />
            </div>
          </div>
          <Button variant="primary" size="lg" className="w-full" loading={loading} onClick={onCheckout}>
            Place Order
          </Button>
        </CardFooter>
      )}
    </Card>
  )
}
