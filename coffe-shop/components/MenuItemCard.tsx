import React from 'react'
import Image from 'next/image'
import { Card, Badge, Price } from '@/components/ui'
import { getBadgeVariant, type MenuBadge } from '@/data/menu'

interface MenuItemCardProps {
  name: string
  description: string
  price: number
  badge?: MenuBadge
  imageId: number
}

export function MenuItemCard({ name, description, price, badge, imageId }: MenuItemCardProps) {
  const badgeVariant = badge ? getBadgeVariant(badge) : null
  const imageUrl = `/images/menu/${imageId}.webp`

  return (
    <Card hover className="group flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1e1c18] via-transparent to-transparent" />
        {badge && badgeVariant && (
          <div className="absolute top-3 left-3">
            <Badge variant={badgeVariant}>{badge}</Badge>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="font-serif font-bold text-lg text-[#f0ebe0] leading-tight">
            {name}
          </h3>
        </div>
        <p className="flex-1 text-sm leading-relaxed text-[#7a7268]">{description}</p>
        <div className="flex items-center pt-2 border-t border-[#2d2b27]">
          <Price amount={price} />
        </div>
      </div>
    </Card>
  )
}
