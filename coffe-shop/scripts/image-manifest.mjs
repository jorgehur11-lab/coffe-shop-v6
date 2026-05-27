/**
 * image-manifest.mjs
 *
 * Single source of truth for every stock photo used in the project.
 * Each entry maps a Pexels photo ID to a category folder, target dimensions,
 * and WebP quality. The optimize-images script reads this manifest to:
 *   1. Download the image from Pexels
 *   2. Resize it to the specified dimensions (cover crop)
 *   3. Convert to WebP
 *   4. Write to  public/images/{category}/{id}.webp
 *
 * To add a new image:
 *   1. Add an entry here
 *   2. Run:  node scripts/optimize-images.mjs --id <id>
 *   3. Reference in code as:  /images/{category}/{id}.webp
 *
 * Dimension guidelines:
 *   hero          1920 × 1080   q85   full-bleed home page hero
 *   events         900 ×  600   q82   event cards  (h-52 in the UI)
 *   menu           800 ×  600   q82   menu item cards  (h-48 in the UI)
 *   about (hero)  1920 ×  900   q85   about page hero banner
 *   about (rest)   900 ×  600   q82   founder portraits, location section
 */

export const images = [

  // ── Home: hero ───────────────────────────────────────────────────────────
  { id: 302899, category: 'hero',   width: 1920, height: 1080, quality: 85 },

  // ── Home: event cards ────────────────────────────────────────────────────
  { id: 302899, category: 'events', width: 900,  height: 600,  quality: 82 },
  { id: 7622841, category: 'events', width: 900,  height: 600,  quality: 82 },

  // ── About page ───────────────────────────────────────────────────────────
  // Hero banner (60vh full-bleed)
  { id: 1855214, category: 'about', width: 1920, height: 900,  quality: 85 },
  // Elena Marchetti portrait  (h-[480px], ~50 vw)
  { id: 3184291, category: 'about', width: 900,  height: 600,  quality: 82 },
  // Thomas Okafor portrait
  { id: 373639,  category: 'about', width: 900,  height: 600,  quality: 82 },
  // Location / storefront
  { id: 302899,  category: 'about', width: 900,  height: 600,  quality: 82 },

  // ── Menu: Espresso ───────────────────────────────────────────────────────
  { id: 9050518,  category: 'menu', width: 800, height: 600, quality: 82 }, // espresso
  { id: 26626461, category: 'menu', width: 800, height: 600, quality: 82 }, // double-espresso
  { id: 131053,   category: 'menu', width: 800, height: 600, quality: 82 }, // cortado
  { id: 312418,   category: 'menu', width: 800, height: 600, quality: 82 }, // macchiato
  { id: 1252933,  category: 'menu', width: 800, height: 600, quality: 82 }, // flat-white
  { id: 2396220,  category: 'menu', width: 800, height: 600, quality: 82 }, // cappuccino
  { id: 2133185,  category: 'menu', width: 800, height: 600, quality: 82 }, // latte
  { id: 8983399,  category: 'menu', width: 800, height: 600, quality: 82 }, // oat-latte
  { id: 69975,    category: 'menu', width: 800, height: 600, quality: 82 }, // americano + pourover-guatemala (shared photo)
  { id: 302887,   category: 'menu', width: 800, height: 600, quality: 82 }, // long-black
  { id: 4350099,  category: 'menu', width: 800, height: 600, quality: 82 }, // gibraltar
  { id: 374147,   category: 'menu', width: 800, height: 600, quality: 82 }, // mocha
  { id: 302896,   category: 'menu', width: 800, height: 600, quality: 82 }, // dirty-chai

  // ── Menu: Filter ─────────────────────────────────────────────────────────
  { id: 7125760,  category: 'menu', width: 800, height: 600, quality: 82 }, // black-filter
  { id: 14377716, category: 'menu', width: 800, height: 600, quality: 82 }, // filter-of-the-day
  { id: 2121746,  category: 'menu', width: 800, height: 600, quality: 82 }, // cold-brew
  { id: 8605859,  category: 'menu', width: 800, height: 600, quality: 82 }, // nitro-cold-brew
  { id: 6660559,  category: 'menu', width: 800, height: 600, quality: 82 }, // pourover-ethiopia
  { id: 7622841,  category: 'menu', width: 800, height: 600, quality: 82 }, // pourover-colombia
  // pourover-guatemala uses id 69975 — already listed in Espresso section above

  // ── Menu: Cold Drinks ────────────────────────────────────────────────────
  { id: 11136849, category: 'menu', width: 800, height: 600, quality: 82 }, // iced-latte
  { id: 6328977,  category: 'menu', width: 800, height: 600, quality: 82 }, // iced-oat-latte
  { id: 16496287, category: 'menu', width: 800, height: 600, quality: 82 }, // iced-americano
  { id: 2775860,  category: 'menu', width: 800, height: 600, quality: 82 }, // iced-cortado
  { id: 10738363, category: 'menu', width: 800, height: 600, quality: 82 }, // iced-mocha
  { id: 327090,   category: 'menu', width: 800, height: 600, quality: 82 }, // sparkling-water
  { id: 13887363, category: 'menu', width: 800, height: 600, quality: 82 }, // house-tonic
  { id: 5946969,  category: 'menu', width: 800, height: 600, quality: 82 }, // matcha-latte-iced
  { id: 2227126,  category: 'menu', width: 800, height: 600, quality: 82 }, // seasonal-agua-fresca

  // ── Menu: Pastries ───────────────────────────────────────────────────────
  { id: 19296861, category: 'menu', width: 800, height: 600, quality: 82 }, // butter-croissant
  { id: 3892469,  category: 'menu', width: 800, height: 600, quality: 82 }, // almond-croissant
  { id: 890578,   category: 'menu', width: 800, height: 600, quality: 82 }, // pain-au-chocolat
  { id: 267308,   category: 'menu', width: 800, height: 600, quality: 82 }, // morning-bun
  { id: 1387444,  category: 'menu', width: 800, height: 600, quality: 82 }, // cardamom-knot
  { id: 7966375,  category: 'menu', width: 800, height: 600, quality: 82 }, // banana-bread
  { id: 10819659, category: 'menu', width: 800, height: 600, quality: 82 }, // seasonal-galette
  { id: 5386663,  category: 'menu', width: 800, height: 600, quality: 82 }, // dark-chocolate-cookie
  { id: 11538110, category: 'menu', width: 800, height: 600, quality: 82 }, // kouign-amann

  // ── Menu: Sandwiches ─────────────────────────────────────────────────────
  { id: 566566,   category: 'menu', width: 800, height: 600, quality: 82 }, // egg-aged-cheddar
  { id: 4552133,  category: 'menu', width: 800, height: 600, quality: 82 }, // bacon-egg-cheddar
  { id: 1656685,  category: 'menu', width: 800, height: 600, quality: 82 }, // avocado-toast
  { id: 3957501,  category: 'menu', width: 800, height: 600, quality: 82 }, // smoked-salmon-bagel
  { id: 17780276, category: 'menu', width: 800, height: 600, quality: 82 }, // ham-gruyere
  { id: 4109946,  category: 'menu', width: 800, height: 600, quality: 82 }, // mushroom-brie
  { id: 17498978, category: 'menu', width: 800, height: 600, quality: 82 }, // turkey-swiss
  { id: 6169448,  category: 'menu', width: 800, height: 600, quality: 82 }, // caprese
  { id: 15110224, category: 'menu', width: 800, height: 600, quality: 82 }, // prosciutto-fig
]
