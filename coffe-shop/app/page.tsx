import Image from 'next/image'
import Link from 'next/link'
import { menuItems } from '@/data/menu'
import { MenuItemCard } from '@/components/MenuItemCard'
import { HeroReserveButton } from '@/components/HeroReserveButton'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Heading } from '@/components/ui/Heading'

const popularItems = menuItems.filter(item => item.badge === 'House Favorite').slice(0, 6)

const EVENTS = [
  {
    id: 'open-mic',
    tag: 'Weekly',
    day: 'Every Friday',
    time: '7:00 PM',
    title: 'Open Mic Night',
    description:
      'Local musicians, poets, and spoken word artists take the floor. All styles welcome. We keep the espresso flowing. Free entry — doors open at 6:30 PM.',
    imageId: 302899, // dark moody coffee shop interior — atmosphere for evening event
  },
  {
    id: 'tasting',
    tag: 'Weekly',
    day: 'Every Saturday',
    time: '10:00 AM',
    title: 'Coffee Tasting Session',
    description:
      'Led by Elena, our Head of Coffee. We explore three single-origin coffees — their farms, their processing, and what ends up in your cup. Tickets £10, includes all tastings.',
    imageId: 7622841, // ceramic coffee dripper with filter — coffee tasting setup
  },
]

export default function HomePage() {
  return (
    <main>
      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden">
        <Image
          src="/images/hero/302899.webp"
          alt="Brew & Co. coffee shop interior — dark, warm, inviting"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        {/* Layered gradients for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080705] via-[#080705]/50 to-[#080705]/20" />
        <div className="absolute inset-0 bg-[#080705]/30" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-6 px-6 max-w-3xl mx-auto">
          <SectionLabel accent className="sur-enter">
            Bermondsey Street, London · Est. 2019
          </SectionLabel>

          <h1 className="font-display font-black text-[clamp(3.5rem,10vw,8rem)] text-[#f0ebe0] leading-none tracking-[-0.03em] sur-enter sur-enter-1">
            Brew <span className="text-[#c8813a]">&amp;</span> Co.
          </h1>

          <p className="font-sans text-base md:text-lg text-[#b0a99e] max-w-xl leading-relaxed sur-enter sur-enter-2">
            Specialty coffee, fresh pastries, and light lunches.<br className="hidden md:block" />
            A neighbourhood spot in the heart of SE1.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 sur-enter sur-enter-3">
            <HeroReserveButton />
            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-2 font-sans font-medium tracking-[0.06em] uppercase h-14 px-8 text-xs rounded-[2px] bg-transparent text-[#f0ebe0] border border-[#4a4640] hover:border-[#c8813a] hover:text-[#c8813a] transition-all duration-150 active:bg-[rgba(200,129,58,0.06)]"
            >
              View Menu
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#7a7268]">Scroll</span>
          <svg width="1" height="32" viewBox="0 0 1 32" fill="none">
            <line x1="0.5" y1="0" x2="0.5" y2="32" stroke="#7a7268" strokeWidth="1"/>
          </svg>
        </div>
      </section>

      {/* ── Popular Items ─────────────────────────────────────────── */}
      <section className="py-24 bg-[#141210]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="mb-12">
            <SectionLabel accent className="mb-4">House Favorites</SectionLabel>
            <Heading as="h2" serif size="2xl" className="max-w-lg">
              What We&apos;re Known For
            </Heading>
            <p className="mt-4 font-sans text-sm text-[#7a7268] max-w-md leading-relaxed">
              These are the ones people come back for. Across the bar and across the menu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularItems.map(item => (
              <MenuItemCard key={item.id} {...item} />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#c8813a] hover:text-[#e8973f] transition-colors duration-150"
            >
              Full Menu
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M1 5h12M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Events ───────────────────────────────────────────────── */}
      <section className="py-24 bg-[#0c0b09] border-t border-[#1e1c18]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="mb-12">
            <SectionLabel className="mb-4">At the Shop</SectionLabel>
            <Heading as="h2" serif size="2xl">
              Upcoming Events
            </Heading>
            <p className="mt-4 font-sans text-sm text-[#7a7268] max-w-md leading-relaxed">
              The shop is more than coffee. Pull up a chair.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {EVENTS.map(event => (
              <div key={event.id} className="group relative overflow-hidden rounded-[2px] border border-[#2d2b27] bg-[#1e1c18] hover:border-[#4a4640] transition-all duration-250">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={`/images/events/${event.imageId}.webp`}
                    alt={event.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e1c18] via-[#1e1c18]/40 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center font-sans font-medium uppercase tracking-[0.12em] rounded-[2px] px-2.5 py-1 text-[10px] bg-[rgba(200,129,58,0.12)] text-[#c8813a] border border-[rgba(200,129,58,0.3)]">
                      {event.tag}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-mono text-[11px] text-[#c8813a]">{event.day}</span>
                    <span className="h-px w-4 bg-[#2d2b27]" />
                    <span className="font-mono text-[11px] text-[#7a7268]">{event.time}</span>
                  </div>
                  <h3 className="font-serif font-bold text-2xl text-[#f0ebe0] mb-3 leading-tight">
                    {event.title}
                  </h3>
                  <p className="font-sans text-sm text-[#7a7268] leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ───────────────────────────────────────────── */}
      <section className="py-20 bg-[#141210] border-t border-[#1e1c18]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#7a7268] mb-2">
              Bermondsey Street, SE1
            </p>
            <p className="font-serif font-bold text-3xl text-[#f0ebe0]">
              Open 7am – 6pm daily.
            </p>
            <p className="mt-2 font-sans text-sm text-[#7a7268]">
              Walk-ins welcome. Reservations preferred for groups of 4 or more.
            </p>
          </div>
          <HeroReserveButton />
        </div>
      </section>
    </main>
  )
}
