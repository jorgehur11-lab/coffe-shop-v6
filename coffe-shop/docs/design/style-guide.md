# SUR01 — Style Guide

> **QUIET ENERGY · BOLD CLARITY**

---

## Brand Overview

SUR01 is a specialty coffee shop built on industrial restraint. Every surface earns its place. The space is moody but never cold; warm but never cozy. It lives in the tension between raw materials and precise craft — concrete floors, wood bars, black steel, and the amber warmth of a perfect pull.

The digital product carries the same ethos: dark, deliberate, honest.

---

## Brand Voice

| Attribute | Expression |
|-----------|-----------|
| **Tone** | Direct. Unhurried. Confident without performance. |
| **Register** | Minimal prose. Short sentences. No filler. |
| **Energy** | Quiet power — never shouting, always present. |
| **Avoid** | Exclamation marks. "Discover." "Journey." "Elevate." Warm-and-fuzzy marketing copy. |

### Writing Examples

```
✓  Single origin. Black. No menu.
✓  We open at 7. We close when it's done.
✓  The bar is yours.

✗  Discover the journey of every cup!
✗  Elevating your coffee experience.
✗  Crafted with love for the community.
```

---

## Color System

### Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-sur-void` | `#080705` | Deepest shadow, scrim overlays |
| `--color-sur-black` | `#0c0b09` | True black |
| `--color-sur-dark` | `#141210` | **Primary background** |
| `--color-sur-charcoal` | `#1e1c18` | **Card / surface background** |
| `--color-sur-pitch` | `#252320` | Elevated surface |
| `--color-sur-concrete` | `#2d2b27` | **Default border** |
| `--color-sur-stone` | `#4a4640` | Dividers, subtle borders |
| `--color-sur-pebble` | `#5c5750` | Disabled states |
| `--color-sur-warm-gray` | `#7a7268` | **Secondary / muted text** |
| `--color-sur-ash` | `#b0a99e` | Tertiary text, placeholders |
| `--color-sur-fog` | `#d8d2c8` | Subtle light text |
| `--color-sur-linen` | `#ede8de` | Light text on dark |
| `--color-sur-cream` | `#f0ebe0` | **Primary text** |
| `--color-sur-white` | `#faf7f2` | Pure white, display text |
| `--color-sur-amber` | `#c8813a` | **Primary accent** |
| `--color-sur-amber-glow` | `#e8973f` | Hover / active accent |
| `--color-sur-amber-dim` | `#a36728` | Pressed / dark accent |
| `--color-sur-gold` | `#e8a428` | Premium / highlight |
| `--color-sur-bronze` | `#8b5e35` | Deep wood tone |
| `--color-sur-copper` | `#a0632c` | Mid wood |
| `--color-sur-espresso` | `#3d2414` | Darkest wood, strong tints |

### Surface Hierarchy

```
Page background      #141210  --color-sur-dark
Card / panel         #1e1c18  --color-sur-charcoal
Elevated card        #252320  --color-sur-pitch
Input / control      #2d2b27  --color-sur-concrete
Hover state          rgba(255,255,255,0.03)
Active / pressed     rgba(200,129,58,0.06)
```

### Accent Usage Rules

- Amber (`#c8813a`) is used **sparingly** — one primary action per view, key labels, active states.
- Never use amber as a large fill — it lives in borders, text, icons, and small highlights.
- Gold (`#e8a428`) is reserved for premium indicators (single origin badge, special items).
- No gradients except warm horizontal fade on hero sections (black → espresso).

---

## Typography

### Font Stack

| Role | Family | Weight | Notes |
|------|--------|--------|-------|
| **Display** | Playfair Display | 900 (Black) | Hero headings, brand name |
| **Heading** | Cormorant Garamond | 600–700 | Section headings, subheadings |
| **Body** | Geist Sans | 400–500 | All body copy, UI text |
| **Label** | Geist Sans | 500 | Uppercase, tracked — categories, nav |
| **Mono** | Geist Mono | 400 | Prices, codes, data |

### Next.js Font Setup

```tsx
// app/layout.tsx
import { Geist, Geist_Mono } from 'next/font/google'
import { Playfair_Display, Cormorant_Garamond } from 'next/font/google'

const playfair = Playfair_Display({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['400', '700', '900'],
})

const cormorant = Cormorant_Garamond({
  variable: '--font-serif',
  subsets: ['latin'],
  weight: ['400', '600', '700'],
})
```

### Type Scale

| Step | Size | Line Height | Tracking | Usage |
|------|------|-------------|---------|-------|
| `2xs` | 10px | 1.4 | +0.14em | Micro tags, footnotes |
| `xs`  | 12px | 1.4 | +0.14em | Legal, captions |
| `sm`  | 14px | 1.5 | normal  | Secondary body |
| `base`| 16px | 1.65| normal  | Primary body |
| `lg`  | 18px | 1.5 | -0.01em | Large body |
| `xl`  | 20px | 1.4 | -0.01em | Lead / intro |
| `2xl` | 24px | 1.3 | -0.02em | Small heading |
| `3xl` | 30px | 1.2 | -0.02em | Section heading |
| `4xl` | 36px | 1.15| -0.03em | Page heading |
| `5xl` | 48px | 1.1 | -0.03em | Display |
| `6xl` | 60px | 1.05| -0.04em | Large display |
| `7xl` | 72px | 1.0 | -0.04em | Hero |
| `8xl` | 96px | 1.0 | -0.04em | Poster |
| `9xl` | 128px| 1.0 | -0.05em | Brand mark |

### Typography Rules

1. **Display text** (Playfair Display Black) is uppercase or mixed-case, never sentence-case at large sizes.
2. **Labels** are always uppercase with `letter-spacing: 0.14em`.
3. **Body text** never exceeds `max-w-prose` (65ch).
4. **No text decorations** on headings. Underline only interactive inline links.
5. **Hierarchy is achieved through size + weight + color**, not by adding decorative elements.

---

## Iconography

- Use **Lucide React** for all system icons — thin stroke, consistent weight.
- Icon size: `16px` (sm), `20px` (base), `24px` (lg).
- Stroke width: `1.5` default — never bolder than `2`.
- Color: `--color-sur-warm-gray` for inactive, `--color-sur-cream` for active, `--color-sur-amber` for accent icons.

---

## Spacing Principles

The spacing system is built on an **8px base unit** with a 4px half-step for tight contexts.

```
Component internal padding:   16px (base)
Card padding:                 24px
Section padding:              64px–96px vertical
Page gutter:                  max(24px, 5vw)
Max content width:            1200px
Narrow content width:         720px
```

### Rhythm Rules

- **Vertical rhythm**: space between components uses multiples of 8.
- **Related elements** are closer (8–16px); **distinct sections** breathe (48–96px).
- Never use arbitrary spacing — always align to the 4/8 grid.

---

## Depth & Texture

### Layering System

```
z-0   Page background (grain texture)
z-10  Content layer
z-20  Sticky header / floating elements
z-30  Drawers, side panels
z-40  Modals, dialogs
z-50  Toasts, notifications
z-60  Tooltips
```

### Grain Texture

Every dark surface carries a subtle film grain at `opacity: 0.035` — this prevents flat digital harshness and evokes the raw concrete aesthetic. Applied via `.sur-grain::after` pseudo-element (see `tokens.css`).

### Amber Glow

Key interactive elements use an amber box-shadow glow on focus/hover:
```css
box-shadow: 0 0 32px 8px rgb(200 129 58 / 0.15);
```

---

## Motion & Animation

### Principles

- **Intentional, not decorative** — animation communicates state, not personality.
- **Fast UI responses**: 150ms for immediate feedback (hover, click).
- **Transitions**: 250ms with `ease-out` for state changes.
- **Page reveals**: 600ms staggered entry using `animation-delay`.
- **No bounce** — use `ease-editorial: cubic-bezier(0.76, 0, 0.24, 1)` for headings.

### Standard Transitions

```css
/* Hover state */
transition: all 150ms cubic-bezier(0, 0, 0.2, 1);

/* Color / background change */
transition: color 250ms ease, background-color 250ms ease;

/* Page entry */
@keyframes sur-fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
animation: sur-fade-up 600ms cubic-bezier(0.76, 0, 0.24, 1) both;
```

---

## Layout

### Grid

- **Base grid**: 12 columns
- **Gutter**: 24px (mobile), 32px (desktop)
- **Max width**: 1200px centered
- **Breakpoints**: sm 640px / md 768px / lg 1024px / xl 1280px

### Common Layouts

| Pattern | Description |
|---------|-------------|
| **Full-bleed hero** | 100vw × 100svh, text over dark overlay |
| **Menu grid** | 2-col (mobile) → 3-col (tablet) → 4-col (desktop) |
| **Feature split** | 50/50 image + text, image bleeds to edge |
| **Editorial strip** | Full-width text section, large type, asymmetric |
| **Sticky sidebar** | Content + fixed order summary at 1024px+ |

---

## Accessibility

- Minimum contrast ratio: **4.5:1** for body text, **3:1** for large text.
- All interactive elements have visible focus rings: `outline: 1.5px solid var(--color-sur-amber); outline-offset: 2px`.
- No animation for users with `prefers-reduced-motion: reduce`.
- All icons paired with text labels or `aria-label`.
- Minimum touch target: **44×44px**.
