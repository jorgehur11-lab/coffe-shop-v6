'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'

interface ReservationModalProps {
  onClose: () => void
}

const TIME_SLOTS = (() => {
  const slots = []
  for (let h = 8; h <= 22; h++) {
    for (const m of [0, 30]) {
      if (h === 22 && m === 30) continue
      const hour = h % 12 === 0 ? 12 : h % 12
      const period = h < 12 ? 'AM' : 'PM'
      const label = `${hour}:${m === 0 ? '00' : '30'} ${period}`
      const value = `${String(h).padStart(2, '0')}:${m === 0 ? '00' : '30'}`
      slots.push({ value, label })
    }
  }
  return slots
})()

export function ReservationModal({ onClose }: ReservationModalProps) {
  const [name, setName] = useState('')
  const [partySize, setPartySize] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name, partySize, date, time }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setError(data.error ?? 'Something went wrong. Please try again.')
        return
      }
      setSubmitted(true)
    } catch {
      setError('Could not reach the server. Check your connection.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[40] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#080705]/85 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="relative z-[41] w-full max-w-md bg-[#1e1c18] border border-[#2d2b27] rounded-[2px] shadow-[0_16px_64px_0_rgb(0_0_0/0.9)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-[#2d2b27]">
          <div>
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#c8813a] mb-1">
              Brew &amp; Co.
            </p>
            <h2 id="modal-title" className="font-serif font-bold text-xl text-[#f0ebe0]">
              Reserve a Table
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-[#7a7268] hover:text-[#f0ebe0] transition-colors p-1"
            aria-label="Close"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          {submitted ? (
            <div className="py-6 flex flex-col items-center text-center gap-4">
              <div className="h-12 w-12 rounded-full bg-[rgba(200,129,58,0.12)] border border-[rgba(200,129,58,0.3)] flex items-center justify-center">
                <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
                  <path d="M1 8l6 6L21 1" stroke="#c8813a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <p className="font-serif font-bold text-lg text-[#f0ebe0] mb-2">
                  Request Received
                </p>
                <p className="font-sans text-sm text-[#7a7268] leading-relaxed">
                  We&apos;ve got your reservation request for {partySize} {parseInt(partySize) === 1 ? 'guest' : 'guests'} on {date} at {TIME_SLOTS.find(s => s.value === time)?.label}.
                  We&apos;ll confirm by phone within 24 hours.
                </p>
              </div>
              <Button variant="secondary" size="md" onClick={onClose} className="mt-2">
                Close
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <Input
                label="Full Name"
                placeholder="Your name"
                value={name}
                onChange={e => setName(e.target.value)}
                required
              />
              <Input
                label="Party Size"
                type="number"
                placeholder="Number of guests"
                min="1"
                max="20"
                value={partySize}
                onChange={e => setPartySize(e.target.value)}
                required
              />
              <Input
                label="Preferred Date"
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                required
              />
              <Select
                label="Preferred Time"
                options={TIME_SLOTS}
                placeholder="Select a time"
                value={time}
                onChange={e => setTime(e.target.value)}
                required
              />
              <p className="font-sans text-xs text-[#4a4640] leading-relaxed">
                We&apos;ll confirm your booking by phone. Walk-ins are also welcome, subject to availability.
              </p>
              {error && (
                <p className="font-sans text-xs text-[#e05a4e]">{error}</p>
              )}
              <div className="flex gap-3 pt-1">
                <Button type="button" variant="ghost" size="md" onClick={onClose} className="flex-1" disabled={loading}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="md" className="flex-1" disabled={loading}>
                  {loading ? 'Sending…' : 'Request Table'}
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
