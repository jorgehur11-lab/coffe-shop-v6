import React from 'react'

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
    '3xl':'tracking-[-0.04em]',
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
