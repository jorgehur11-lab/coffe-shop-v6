import React from 'react'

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
