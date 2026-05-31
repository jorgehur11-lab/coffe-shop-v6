import Image from 'next/image'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Heading } from '@/components/ui/Heading'
import { Divider } from '@/components/ui/Divider'

export default function AboutPage() {
  return (
    <main className="pt-16">

      {/* ── Hero ──────────────────────────────────────────────────── */}
      <section className="relative h-[60vh] flex flex-col items-center justify-end overflow-hidden pb-16">
        <Image
          src="/images/about/1855214.webp"
          alt="Inside Brew & Co. — a quiet corner, newspapers, coffee cups"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080705] via-[#080705]/60 to-[#080705]/10" />
        <div className="relative z-10 text-center px-6">
          <SectionLabel accent className="justify-center mb-4">Our Story</SectionLabel>
          <Heading as="h1" serif size="3xl">
            Brew &amp; Co.
          </Heading>
          <p className="mt-4 font-sans text-sm text-[#b0a99e] max-w-md mx-auto leading-relaxed">
            Ground floor of a former printworks. Bermondsey Street, SE1. We open at 10.
          </p>
        </div>
      </section>

      {/* ── Opening ───────────────────────────────────────────────── */}
      <section className="py-20 bg-[#141210]">
        <div className="max-w-3xl mx-auto px-6 md:px-10">
          <blockquote className="relative">
            <span className="absolute -top-4 -left-4 font-display text-[120px] text-[#1e1c18] leading-none select-none" aria-hidden="true">
              &ldquo;
            </span>
            <p className="relative z-10 font-serif font-bold text-2xl md:text-3xl text-[#f0ebe0] leading-snug">
              We wanted somewhere you could sit alone and not feel watched. Somewhere the coffee was worth thinking about. That&apos;s it. That&apos;s the whole plan.
            </p>
            <footer className="mt-6 flex items-center gap-3">
              <span className="h-px w-6 bg-[#c8813a]" />
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#7a7268]">
                Elena &amp; Thomas, Founders
              </span>
            </footer>
          </blockquote>
        </div>
      </section>

      <Divider className="max-w-7xl mx-auto px-6 md:px-10" />

      {/* ── Founders ──────────────────────────────────────────────── */}
      <section className="py-20 bg-[#141210]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <SectionLabel className="mb-10">The People</SectionLabel>

          {/* Elena */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-20">
            <div className="relative h-[480px] overflow-hidden rounded-[2px]">
              <Image
                src="/images/about/3184291.webp"
                alt="Elena Marchetti, Head of Coffee"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/80 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <span className="inline-flex items-center font-sans font-medium uppercase tracking-[0.12em] rounded-[2px] px-2.5 py-1 text-[10px] bg-[rgba(200,129,58,0.12)] text-[#c8813a] border border-[rgba(200,129,58,0.3)]">
                  Head of Coffee
                </span>
              </div>
            </div>
            <div className="flex flex-col justify-center gap-6">
              <div>
                <Heading as="h2" serif size="xl">Elena Marchetti</Heading>
                <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#7a7268]">
                  Turin, Italy · London, 2009
                </p>
              </div>
              <p className="font-sans text-sm text-[#b0a99e] leading-relaxed">
                Elena came to London at twenty-two to study architecture. She never left. The city got under her skin — the light, the pace, the layers of things old and new pressed against each other.
              </p>
              <p className="font-sans text-sm text-[#b0a99e] leading-relaxed">
                She spent six years as a barista, working her way through some of the most serious coffee bars in Shoreditch and Bermondsey. Not for the career of it — she just couldn&apos;t stop being curious. The science of extraction, the agricultural story behind every bag, the way the same bean could taste completely different depending on how it was processed. She got obsessed.
              </p>
              <p className="font-sans text-sm text-[#b0a99e] leading-relaxed">
                Today Elena sources all the coffee for Brew &amp; Co. directly, travelling to Ethiopia, Colombia, and Guatemala twice a year. She believes in three variables: grind, dose, time. Everything else is ego.
              </p>
            </div>
          </div>

          <Divider className="mb-20" />

          {/* Thomas */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="flex flex-col justify-center gap-6 order-2 lg:order-1">
              <div>
                <Heading as="h2" serif size="xl">Thomas Okafor</Heading>
                <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#7a7268]">
                  Peckham, London · Co-Founder
                </p>
              </div>
              <p className="font-sans text-sm text-[#b0a99e] leading-relaxed">
                Thomas grew up in Peckham. He studied structural engineering and spent three years in Accra working on infrastructure projects before returning to London. Good work, important work — but something felt unresolved.
              </p>
              <p className="font-sans text-sm text-[#b0a99e] leading-relaxed">
                He and Elena met at a cuppings event in Borough Market in 2019. They got talking. He told her about a building he&apos;d been looking at on Bermondsey Street — the ground floor of a former printworks, original brick, high ceilings, beautiful bones. She told him about the coffee she wanted to make. Neither of them meant it to become a business plan. But that&apos;s what it turned into.
              </p>
              <p className="font-sans text-sm text-[#b0a99e] leading-relaxed">
                Thomas runs the shop floor, manages the team, and builds things when they break — which is how he prefers it. He keeps a small notebook behind the bar with every piece of feedback the shop has ever received. He reads it on Sunday mornings.
              </p>
            </div>
            <div className="relative h-[480px] overflow-hidden rounded-[2px] order-1 lg:order-2">
              <Image
                src="/images/about/373639.webp"
                alt="Thomas Okafor behind the bar at Brew & Co."
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/80 to-transparent" />
              <div className="absolute bottom-5 left-5">
                <span className="inline-flex items-center font-sans font-medium uppercase tracking-[0.12em] rounded-[2px] px-2.5 py-1 text-[10px] bg-[rgba(200,129,58,0.12)] text-[#c8813a] border border-[rgba(200,129,58,0.3)]">
                  Co-Founder
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Philosophy ────────────────────────────────────────────── */}
      <section className="py-20 bg-[#0c0b09] border-t border-[#1e1c18]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <SectionLabel className="mb-10">How We Think</SectionLabel>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#2d2b27] rounded-[2px] overflow-hidden">
            {[
              {
                title: 'Precision without performance.',
                body: 'Every variable in our process is deliberate. We measure, record, and adjust. Not to show you the data — just to get it right, quietly.',
              },
              {
                title: 'The right pace.',
                body: 'Not fast food, not slow food. Coffee takes the time it takes. The bar is a place to wait well.',
              },
              {
                title: 'Honesty about the product.',
                body: "We won't always have what you want. Our menu is short by design. We know what we're good at.",
              },
            ].map((pillar, i) => (
              <div
                key={i}
                className={`p-8 md:p-10 bg-[#141210] ${i < 2 ? 'border-b md:border-b-0 md:border-r border-[#2d2b27]' : ''}`}
              >
                <p className="font-mono text-[10px] text-[#4a4640] mb-4">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="font-serif font-bold text-xl text-[#f0ebe0] mb-4 leading-snug">
                  {pillar.title}
                </h3>
                <p className="font-sans text-sm text-[#7a7268] leading-relaxed">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Location ──────────────────────────────────────────────── */}
      <section className="py-20 bg-[#141210] border-t border-[#1e1c18]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="relative h-80 overflow-hidden rounded-[2px]">
              <Image
                src="/images/about/302899.webp"
                alt="Brew & Co. storefront on Bermondsey Street"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[#080705]/20" />
            </div>
            <div className="flex flex-col gap-6">
              <SectionLabel accent>Find Us</SectionLabel>
              <Heading as="h2" serif size="xl">
                Bermondsey Street, SE1
              </Heading>
              <p className="font-sans text-sm text-[#b0a99e] leading-relaxed">
                Ground floor of a former printworks. The walls are the original brick. The bar is black steel and reclaimed elm. Two minutes from London Bridge.
              </p>
              <div className="flex flex-col gap-3">
                {[
                  { label: 'Monday – Wednesday', value: '10:00 AM – 12:00 PM' },
                  { label: 'Thursday – Friday', value: '10:00 AM – 6:00 PM' },
                  { label: 'Saturday', value: '11:00 AM – 5:00 PM' },
                  { label: 'Sunday', value: '12:00 PM – 4:00 PM' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between py-3 border-b border-[#1e1c18]">
                    <span className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-[#7a7268]">{label}</span>
                    <span className="font-mono text-sm text-[#f0ebe0]">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}
