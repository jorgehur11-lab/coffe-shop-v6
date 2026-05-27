import { menuItems, categories, type MenuCategory } from '@/data/menu'
import { MenuItemCard } from '@/components/MenuItemCard'
import { MenuTabs } from '@/components/MenuTabs'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Heading } from '@/components/ui/Heading'

const CATEGORY_IDS: Record<MenuCategory, string> = {
  Espresso: 'espresso',
  Filter: 'filter',
  'Cold Drinks': 'cold-drinks',
  Pastries: 'pastries',
  Sandwiches: 'sandwiches',
}

const CATEGORY_DESCRIPTIONS: Record<MenuCategory, string> = {
  Espresso: 'Pulled to order. The foundation of everything.',
  Filter: 'Single origin. Patient brewing. No rush.',
  'Cold Drinks': 'Built for the warm hours. Or whenever.',
  Pastries: 'Laminated in-house. Baked before you arrive.',
  Sandwiches: 'Real food. Available until we run out.',
}

const grouped = categories.reduce((acc, cat) => {
  acc[cat] = menuItems.filter(item => item.category === cat)
  return acc
}, {} as Record<MenuCategory, typeof menuItems>)

export default function MenuPage() {
  return (
    <main className="pt-16 min-h-screen bg-[#141210]">
      {/* ── Header ────────────────────────────────────────────────── */}
      <div className="py-16 px-6 md:px-10 max-w-7xl mx-auto">
        <SectionLabel accent className="mb-4">Brew &amp; Co.</SectionLabel>
        <Heading as="h1" serif size="3xl" className="max-w-lg">
          The Menu
        </Heading>
        <p className="mt-4 font-sans text-sm text-[#7a7268] max-w-sm leading-relaxed">
          Everything is made with care. Some items are seasonal or limited — ask the bar what&apos;s available today.
        </p>
      </div>

      {/* ── Sticky Tabs ───────────────────────────────────────────── */}
      <MenuTabs />

      {/* ── Category Sections ─────────────────────────────────────── */}
      {categories.map(category => {
        const items = grouped[category]
        const sectionId = CATEGORY_IDS[category]

        return (
          <section
            key={category}
            id={sectionId}
            className="py-16 border-t border-[#1e1c18] scroll-mt-[112px]"
          >
            <div className="max-w-7xl mx-auto px-6 md:px-10">
              {/* Category header */}
              <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
                <div>
                  <Heading as="h2" serif size="xl" className="mb-2">
                    {category}
                  </Heading>
                  <p className="font-sans text-sm text-[#7a7268] italic">
                    {CATEGORY_DESCRIPTIONS[category]}
                  </p>
                </div>
                <span className="font-mono text-[10px] text-[#4a4640] uppercase tracking-[0.14em] shrink-0">
                  {items.length} {items.length === 1 ? 'item' : 'items'}
                </span>
              </div>

              {/* Items grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {items.map(item => (
                  <MenuItemCard key={item.id} {...item} />
                ))}
              </div>
            </div>
          </section>
        )
      })}

      {/* ── Footer CTA ────────────────────────────────────────────── */}
      <div className="py-16 bg-[#0c0b09] border-t border-[#1e1c18]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 text-center">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#7a7268] mb-3">
            Join us
          </p>
          <p className="font-serif font-bold text-2xl text-[#f0ebe0] mb-6">
            Come in. We&apos;ll put something in your hands.
          </p>
          <p className="font-sans text-sm text-[#7a7268]">
            Bermondsey Street, SE1 · Open daily from 7am
          </p>
        </div>
      </div>
    </main>
  )
}
