'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { ReservationModal } from '@/components/ReservationModal'

export function HeroReserveButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <Button variant="primary" size="lg" onClick={() => setIsOpen(true)}>
        Reserve a Table
      </Button>
      {isOpen && <ReservationModal onClose={() => setIsOpen(false)} />}
    </>
  )
}
