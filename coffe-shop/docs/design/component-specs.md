# SUR01 Component Specifications

All components live in `docs/design/components.tsx` and are ready to copy into `app/components/`.
Tech stack: **Next.js 16 · React 19 · TypeScript · Tailwind CSS v4**.

---

## Setup Requirements

### 1. Add Google Fonts

Update `app/layout.tsx` to load display and serif fonts:

```tsx
import { Geist, Geist_Mono, Playfair_Display, Cormorant_Garamond } from 'next/font/google'

const playfair = Playfair_Display({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  display: 'swap',
})

// Add variables to <html> tag:
// className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${cormorant.variable}`}
```

### 2. Import Design Tokens

Add to `app/globals.css`:

```css
@import "tailwindcss";
@import "../docs/design/tokens.css";
```

Or copy `tokens.css` into `app/` and adjust the path.

---

## Component Reference

---

### Button

**File**: `components/Button.tsx`  
**Purpose**: All clickable actions — primary CTA, secondary actions, ghost controls.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'outline' \| 'danger'` | `'primary'` | Visual style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Height and padding |
| `loading` | `boolean` | `false` | Shows spinner, disables interaction |
| `icon` | `ReactNode` | — | Optional icon element |
| `iconPosition` | `'left' \| 'right'` | `'left'` | Icon placement |

#### Sizes

| Size | Height | Padding | Font size |
|------|--------|---------|-----------|
| `sm` | 32px | 16px h | 10px |
| `md` | 44px | 24px h | 11px |
| `lg` | 56px | 32px h | 12px |

#### Usage

```tsx
// Primary action — one per view
<Button variant="primary" size="lg">Place Order</Button>

// Secondary
<Button variant="secondary">View Menu</Button>

// Ghost — low-hierarchy actions
<Button variant="ghost">Cancel</Button>

// Outline — bordered, no fill
<Button variant="outline" size="sm">Add</Button>

// With icon
<Button variant="primary" icon={<PlusIcon size={16} />} iconPosition="left">
  Add to Order
</Button>

// Loading state
<Button variant="primary" loading>Placing order...</Button>
```

#### Design Rules

- Only one `primary` button per view.
- Text is always uppercase with `letter-spacing: 0.06em`.
- Border radius is `2px` — intentionally sharp, not rounded.
- Amber buttons carry a subtle amber glow shadow.

---

### Badge

**File**: `components/Badge.tsx`  
**Purpose**: Labels, tags, status indicators, category markers.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'amber' \| 'gold' \| 'muted'` | `'default'` | Color style |
| `size` | `'sm' \| 'md'` | `'md'` | Text and padding size |

#### Usage

```tsx
<Badge variant="amber">Single Origin</Badge>
<Badge variant="gold">Seasonal</Badge>
<Badge variant="default">Espresso</Badge>
<Badge variant="muted">Sold Out</Badge>
```

#### Design Rules

- Always uppercase, tracked (`letter-spacing: 0.12em`).
- `gold` variant is reserved for premium/featured items — use sparingly.
- Never stack more than 2 badges on one element.

---

### Card / CardHeader / CardBody / CardFooter

**File**: `components/Card.tsx`  
**Purpose**: Container surface for grouped content.

#### Card Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `hover` | `boolean` | `false` | Enables hover state (pointer cursor, background shift) |
| `accent` | `boolean` | `false` | Adds amber top border — draws eye to featured cards |
| `onClick` | `() => void` | — | Makes card interactive |

#### Usage

```tsx
// Basic card
<Card>
  <CardBody>Content</CardBody>
</Card>

// Interactive card with accent
<Card hover accent onClick={handleClick}>
  <CardHeader>
    <Heading as="h3" size="sm">Title</Heading>
  </CardHeader>
  <CardBody>Body content</CardBody>
  <CardFooter>
    <Button variant="outline" size="sm">Action</Button>
  </CardFooter>
</Card>
```

#### Design Rules

- Background: `#1e1c18` (one step above page background).
- Border: `1px solid #2d2b27` — visible but quiet.
- Hover state lifts with darker shadow, not a color change.
- Inner dividers (`CardHeader`, `CardFooter`) use `border-[#2d2b27]`.

---

### MenuItemCard

**File**: `components/MenuItemCard.tsx`  
**Purpose**: Product card for the coffee menu grid. Combines image, metadata, and add-to-order action.

#### Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `name` | `string` | Yes | Product name |
| `origin` | `string` | No | Origin label (e.g., "Ethiopia · Yirgacheffe") |
| `description` | `string` | Yes | Short description |
| `price` | `number` | Yes | Price in dollars |
| `tag` | `string` | No | Featured badge text (e.g., "Seasonal") |
| `imageUrl` | `string` | No | Product image |
| `onAdd` | `() => void` | No | Add to order callback |

#### Usage

```tsx
<MenuItemCard
  name="Black Filter"
  origin="Ethiopia · Yirgacheffe"
  description="Bright stone fruit, bergamot, clean finish."
  price={4.50}
  tag="Single Origin"
  imageUrl="/images/filter-black.jpg"
  onAdd={() => addToOrder('black-filter')}
/>
```

#### Grid Layout

```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
  {items.map(item => <MenuItemCard key={item.id} {...item} />)}
</div>
```

---

### Input

**File**: `components/Input.tsx`  
**Purpose**: Text input for forms — name, email, notes.

#### Props

| Prop | Type | Description |
|------|------|-------------|
| `label` | `string` | Uppercase label above the field |
| `hint` | `string` | Muted helper text below |
| `error` | `string` | Error message (overrides hint, changes border to red) |
| `icon` | `ReactNode` | Leading icon inside the field |

#### States

| State | Border | Shadow |
|-------|--------|--------|
| Default | `#2d2b27` | none |
| Hover | `#4a4640` | none |
| Focus | `#c8813a` | `0 0 0 1px #c8813a` |
| Error | `#7a2a24` → `#e05a4e` on focus | `0 0 0 1px #e05a4e` |
| Disabled | `#2d2b27` + 40% opacity | none |

#### Usage

```tsx
<Input label="Name" placeholder="Your name" />
<Input label="Email" type="email" hint="We'll send your receipt here." />
<Input label="Phone" error="Invalid phone number." />
<Input label="Search" icon={<SearchIcon size={16} />} placeholder="Search drinks..." />
```

---

### Select

**File**: `components/Select.tsx`  
**Purpose**: Dropdown selection — size, temperature, milk type.

#### Props

| Prop | Type | Description |
|------|------|-------------|
| `label` | `string` | Field label |
| `options` | `{ value: string; label: string }[]` | Option list |
| `placeholder` | `string` | Disabled default option |
| `error` | `string` | Validation error |

#### Usage

```tsx
<Select
  label="Milk"
  placeholder="Select milk"
  options={[
    { value: 'whole', label: 'Whole' },
    { value: 'oat', label: 'Oat' },
    { value: 'almond', label: 'Almond' },
    { value: 'none', label: 'Black' },
  ]}
/>
```

---

### Textarea

**File**: `components/Textarea.tsx`  
**Purpose**: Multi-line text input — order notes, special instructions.

Same props and states as `Input`, minus `icon`. Min height 100px, vertically resizable.

---

### Divider

**File**: `components/Divider.tsx`  
**Purpose**: Horizontal rule to separate content sections.

```tsx
<Divider />                        // Simple line
<Divider label="Or continue" />    // Line with centered label
```

---

### Label

**File**: `components/Label.tsx`  
**Purpose**: Uppercase tracked text for field labels, category headers, metadata.

```tsx
<Label>Single Origin</Label>
<Label className="text-[#c8813a]">Featured</Label>
```

Style: `font-sans 10px font-medium uppercase tracking-[0.14em] text-[#7a7268]`

---

### Heading

**File**: `components/Heading.tsx`  
**Purpose**: Semantic headings using the type scale.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `as` | `'h1' \| 'h2' \| 'h3' \| 'h4'` | `'h2'` | HTML element |
| `size` | `'2xs' … '3xl'` | `'lg'` | Visual size |
| `serif` | `boolean` | `false` | Uses Playfair Display Black if true, else Cormorant |

```tsx
// Hero heading — Playfair Black
<Heading as="h1" size="3xl" serif>SUR01</Heading>

// Section heading — Cormorant
<Heading as="h2" size="xl">The Menu</Heading>

// Card heading
<Heading as="h3" size="sm">Black Filter</Heading>
```

---

### SectionLabel

**File**: `components/SectionLabel.tsx`  
**Purpose**: Section openers — decorative line + uppercase text.

```tsx
<SectionLabel>The Menu</SectionLabel>
<SectionLabel accent>Featured Today</SectionLabel>
```

Renders: `——  LABEL TEXT` with an amber or gray leading line.

---

### Price

**File**: `components/Price.tsx`  
**Purpose**: Consistently styled monetary amounts in Geist Mono amber.

```tsx
<Price amount={4.50} />           // $4.50
<Price amount={12} size="lg" />   // $12.00 — larger
<Price amount={5} currency="€" /> // €5.00
```

---

### Stepper

**File**: `components/Stepper.tsx`  
**Purpose**: Quantity control for order items. Minus / count / plus.

```tsx
const [qty, setQty] = useState(1)
<Stepper value={qty} min={1} max={10} onChange={setQty} />
```

---

### Tabs

**File**: `components/Tabs.tsx`  
**Purpose**: Category navigation for the menu (Espresso / Filter / Cold / Food).

```tsx
const [active, setActive] = useState('espresso')

<Tabs
  active={active}
  onChange={setActive}
  tabs={[
    { id: 'espresso', label: 'Espresso' },
    { id: 'filter',   label: 'Filter' },
    { id: 'cold',     label: 'Cold' },
    { id: 'food',     label: 'Food', count: 6 },
  ]}
/>
```

Active tab shows an amber `1px` underline. All tab text is uppercase tracked.

---

### Nav

**File**: `components/Nav.tsx`  
**Purpose**: Fixed top navigation bar with frosted background.

```tsx
<Nav
  logo={<span className="font-display text-xl font-black text-[#f0ebe0]">SUR01</span>}
  items={[
    { label: 'Menu',    href: '/menu',    active: true },
    { label: 'About',   href: '/about' },
    { label: 'Find Us', href: '/location' },
  ]}
  cta={<Button variant="primary" size="sm">Order Now</Button>}
/>
```

Height: 64px. Background: `rgba(20,18,16,0.85)` + `backdrop-blur-md`.

---

### OrderSummary

**File**: `components/OrderSummary.tsx`  
**Purpose**: Sticky order panel showing line items, tax calculation, and checkout button.

```tsx
<OrderSummary
  lines={[
    { id: '1', name: 'Black Filter', quantity: 2, price: 4.50 },
    { id: '2', name: 'Cortado',      quantity: 1, price: 3.80, note: 'Oat milk' },
  ]}
  onCheckout={handleCheckout}
  loading={isSubmitting}
/>
```

Tax is calculated at 8% of subtotal. Displays empty state when `lines` is empty.

---

### Toast

**File**: `components/Toast.tsx`  
**Purpose**: Non-blocking notification for order confirmations, errors.

```tsx
// Render in a fixed portal at bottom-right
<Toast message="Added to order" type="success" onDismiss={() => setToast(null)} />
<Toast message="Payment failed. Try again." type="error" onDismiss={() => setToast(null)} />
```

| Type | Accent border |
|------|--------------|
| `default` | Amber `#c8813a` |
| `success` | Green `#5a9e6f` |
| `error` | Red `#e05a4e` |

---

### Skeleton

**File**: `components/Skeleton.tsx`  
**Purpose**: Loading placeholder for content that is being fetched.

```tsx
// In a loading state
<Skeleton className="h-48 w-full" />   // Image placeholder
<Skeleton className="h-4 w-3/4 mt-3" /> // Text line
<Skeleton className="h-4 w-1/2 mt-2" />
```

---

## Page-Level Patterns

### Menu Page Structure

```tsx
export default function MenuPage() {
  return (
    <>
      <Nav ... />
      <main className="pt-16 min-h-screen bg-[#141210]">

        {/* Hero strip */}
        <section className="px-6 md:px-10 py-20 border-b border-[#1e1c18]">
          <SectionLabel accent>The Menu</SectionLabel>
          <Heading as="h1" size="2xl" serif className="mt-4">
            Quiet Energy.<br/>Bold Clarity.
          </Heading>
        </section>

        {/* Category tabs */}
        <div className="sticky top-16 z-10 bg-[#141210] px-6 md:px-10">
          <Tabs tabs={categories} active={active} onChange={setActive} />
        </div>

        {/* Product grid + order sidebar */}
        <div className="flex gap-8 px-6 md:px-10 py-10">
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map(item => <MenuItemCard key={item.id} {...item} />)}
          </div>
          <aside className="hidden lg:block w-80 shrink-0">
            <div className="sticky top-32">
              <OrderSummary lines={orderLines} onCheckout={checkout} />
            </div>
          </aside>
        </div>

      </main>
    </>
  )
}
```

### Form Page Structure

```tsx
<div className="min-h-screen bg-[#141210] flex items-center justify-center px-6 py-24">
  <Card className="w-full max-w-md">
    <CardHeader>
      <SectionLabel accent>Checkout</SectionLabel>
      <Heading as="h2" size="md" className="mt-3">Your Details</Heading>
    </CardHeader>
    <CardBody className="flex flex-col gap-5">
      <Input label="Name" placeholder="Full name" />
      <Input label="Email" type="email" placeholder="you@example.com" />
      <Textarea label="Notes" placeholder="Any special requests?" />
    </CardBody>
    <CardFooter>
      <Button variant="primary" size="lg" className="w-full">Confirm Order</Button>
    </CardFooter>
  </Card>
</div>
```

---

## Animation Patterns

### Page Entry (staggered reveals)

```css
/* globals.css */
@keyframes sur-fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}

.sur-enter {
  animation: sur-fade-up 600ms cubic-bezier(0.76, 0, 0.24, 1) both;
}
.sur-enter-1 { animation-delay: 100ms; }
.sur-enter-2 { animation-delay: 200ms; }
.sur-enter-3 { animation-delay: 300ms; }
.sur-enter-4 { animation-delay: 400ms; }
```

```tsx
<SectionLabel className="sur-enter sur-enter-1" accent>Menu</SectionLabel>
<Heading className="sur-enter sur-enter-2" size="2xl" serif>Quiet Energy.</Heading>
<p className="sur-enter sur-enter-3 text-[#7a7268]">...</p>
```

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  .sur-enter { animation: none; opacity: 1; transform: none; }
}
```

---

## Do / Don't

| Do | Don't |
|----|-------|
| Use amber sparingly as a signal | Fill large areas with amber |
| Uppercase + track all labels | Mix label casing styles |
| One primary button per view | Stack multiple primary buttons |
| Playfair Black for hero text | Use Playfair for body text |
| Sharp `2px` radius on controls | Round buttons with `full` radius |
| Subtle grain on dark surfaces | Heavy textures or patterns |
| Short, declarative copy | Warm/enthusiastic marketing language |
| Geist Mono for prices and data | Inconsistent number formatting |
