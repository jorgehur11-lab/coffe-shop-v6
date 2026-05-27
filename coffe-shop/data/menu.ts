export type MenuCategory = 'Espresso' | 'Filter' | 'Cold Drinks' | 'Pastries' | 'Sandwiches'
export type MenuBadge = 'House Favorite' | 'Popular' | 'Single Origin' | 'Seasonal' | ''

export interface MenuItem {
  id: string
  category: MenuCategory
  name: string
  description: string
  price: number
  badge: MenuBadge
  imageId: number
}

export const categories: MenuCategory[] = [
  'Espresso',
  'Filter',
  'Cold Drinks',
  'Pastries',
  'Sandwiches',
]

export function getBadgeVariant(badge: MenuBadge): 'amber' | 'default' | 'gold' | null {
  if (!badge) return null
  if (badge === 'House Favorite') return 'amber'
  if (badge === 'Popular') return 'default'
  return 'gold'
}

export const menuItems: MenuItem[] = [
  // ── Espresso ────────────────────────────────────────────────────
  {
    id: 'espresso',
    category: 'Espresso',
    name: 'Espresso',
    description: 'A single concentrated shot pulled at high pressure. Clean finish with notes of dark chocolate and dried fig.',
    price: 3.00,
    badge: 'House Favorite',
    imageId: 9050518, // close-up espresso shot from machine
  },
  {
    id: 'double-espresso',
    category: 'Espresso',
    name: 'Double Espresso',
    description: 'Two shots pulled as one. Fuller body and more pronounced sweetness. The bar standard.',
    price: 3.50,
    badge: '',
    imageId: 26626461, // glass of espresso
  },
  {
    id: 'cortado',
    category: 'Espresso',
    name: 'Cortado',
    description: 'Equal parts espresso and warm milk. Cuts the acidity without masking the coffee.',
    price: 4.00,
    badge: 'Popular',
    imageId: 131053, // small white ceramic cup with coffee
  },
  {
    id: 'macchiato',
    category: 'Espresso',
    name: 'Macchiato',
    description: 'A single shot marked with a small amount of dense steamed milk foam. Bold and brief.',
    price: 3.50,
    badge: '',
    imageId: 312418, // closeup espresso in small ceramic cup
  },
  {
    id: 'flat-white',
    category: 'Espresso',
    name: 'Flat White',
    description: 'Two ristretto shots with microfoam poured to the edge. Silky texture with a strong coffee forward finish.',
    price: 4.50,
    badge: 'House Favorite',
    imageId: 1252933, // flat lay latte in white mug
  },
  {
    id: 'cappuccino',
    category: 'Espresso',
    name: 'Cappuccino',
    description: 'One shot with equal thirds of espresso, milk, and dense foam. Classic and balanced.',
    price: 4.50,
    badge: '',
    imageId: 2396220, // cappuccino in white ceramic cup on white saucer
  },
  {
    id: 'latte',
    category: 'Espresso',
    name: 'Latte',
    description: 'Two shots with steamed whole milk and a thin layer of foam. Smooth and approachable.',
    price: 5.00,
    badge: 'Popular',
    imageId: 2133185, // cappuccino/latte in cup with foam
  },
  {
    id: 'oat-latte',
    category: 'Espresso',
    name: 'Oat Latte',
    description: 'Two shots with steamed oat milk. Slightly sweet with a creamy body.',
    price: 5.50,
    badge: 'Popular',
    imageId: 8983399, // flat lay of coffee in cup
  },
  {
    id: 'americano',
    category: 'Espresso',
    name: 'Americano',
    description: 'Two shots pulled long with hot water added. Clean and full in the cup.',
    price: 3.50,
    badge: '',
    imageId: 69975, // black and grey ceramic cup with hot coffee
  },
  {
    id: 'long-black',
    category: 'Espresso',
    name: 'Long Black',
    description: 'Hot water first, then two shots poured over to preserve the crema. Bolder than an Americano.',
    price: 3.75,
    badge: '',
    imageId: 302887, // white coffee cup
  },
  {
    id: 'gibraltar',
    category: 'Espresso',
    name: 'Gibraltar',
    description: 'A small double shot latte served in a four-ounce glass. Strong ratio. Quick drink.',
    price: 4.25,
    badge: '',
    imageId: 4350099, // coffee in small glass — Gibraltar format
  },
  {
    id: 'mocha',
    category: 'Espresso',
    name: 'Mocha',
    description: 'Two shots with steamed milk and house-made dark chocolate. Rich and not overly sweet.',
    price: 5.50,
    badge: '',
    imageId: 374147, // white mug on brown wooden table
  },
  {
    id: 'dirty-chai',
    category: 'Espresso',
    name: 'Dirty Chai',
    description: 'House-spiced chai tea base with a double shot of espresso poured in. Warm and assertive.',
    price: 5.75,
    badge: 'House Favorite',
    imageId: 302896, // woman pouring cappuccino/warm drink
  },

  // ── Filter ──────────────────────────────────────────────────────
  {
    id: 'black-filter',
    category: 'Filter',
    name: 'Black Filter',
    description: 'Single origin pour-over brewed to order. Expect brightness and clarity in the cup.',
    price: 4.50,
    badge: 'Single Origin',
    imageId: 7125760, // faceless barista pouring coffee into dripper
  },
  {
    id: 'filter-of-the-day',
    category: 'Filter',
    name: 'Filter of the Day',
    description: 'Our rotating batch brew. Ask the bar what\'s in today.',
    price: 3.50,
    badge: '',
    imageId: 14377716, // water being poured into cup with coffee filter
  },
  {
    id: 'cold-brew',
    category: 'Filter',
    name: 'Cold Brew',
    description: 'Coarse ground coffee steeped for 18 hours in cold water. Smooth, concentrated, and low acidity.',
    price: 4.75,
    badge: 'Popular',
    imageId: 2121746, // clear drinking glass on black table — dark cold brew
  },
  {
    id: 'nitro-cold-brew',
    category: 'Filter',
    name: 'Nitro Cold Brew',
    description: 'Cold brew charged with nitrogen and poured on tap. Dense, cascading texture.',
    price: 5.25,
    badge: 'Popular',
    imageId: 8605859, // glass of iced coffee — dark, like nitro
  },
  {
    id: 'pourover-ethiopia',
    category: 'Filter',
    name: 'Pourover — Ethiopia',
    description: 'Washed Yirgacheffe. Stone fruit, bergamot, and a clean floral finish.',
    price: 5.50,
    badge: 'Single Origin',
    imageId: 6660559, // glass jar filtering coffee (Chemex)
  },
  {
    id: 'pourover-colombia',
    category: 'Filter',
    name: 'Pourover — Colombia',
    description: 'Natural Huila. Dark cherry, brown sugar, and a syrupy mouthfeel.',
    price: 5.50,
    badge: 'Single Origin',
    imageId: 7622841, // ceramic coffee dripper with filter on coffee pot
  },
  {
    id: 'pourover-guatemala',
    category: 'Filter',
    name: 'Pourover — Guatemala',
    description: 'Washed Antigua. Milk chocolate, hazelnut, and mild citrus acidity.',
    price: 5.25,
    badge: '',
    imageId: 69975, // black ceramic cup with hot black coffee
  },

  // ── Cold Drinks ─────────────────────────────────────────────────
  {
    id: 'iced-latte',
    category: 'Cold Drinks',
    name: 'Iced Latte',
    description: 'Two shots over ice with cold whole milk. No sweetener added by default.',
    price: 5.00,
    badge: 'Popular',
    imageId: 11136849, // iced latte in glass
  },
  {
    id: 'iced-oat-latte',
    category: 'Cold Drinks',
    name: 'Iced Oat Latte',
    description: 'Two shots over ice with cold oat milk. Clean and subtly creamy.',
    price: 5.50,
    badge: 'Popular',
    imageId: 6328977, // milk being poured into iced coffee drink
  },
  {
    id: 'iced-americano',
    category: 'Cold Drinks',
    name: 'Iced Americano',
    description: 'Two shots pulled long over ice with cold water. Crisp and direct.',
    price: 4.00,
    badge: '',
    imageId: 16496287, // close-up of a glass of iced coffee
  },
  {
    id: 'iced-cortado',
    category: 'Cold Drinks',
    name: 'Iced Cortado',
    description: 'Two ristretto shots over a small pour of cold milk and ice.',
    price: 4.50,
    badge: '',
    imageId: 2775860, // clear drinking glass with iced drink
  },
  {
    id: 'iced-mocha',
    category: 'Cold Drinks',
    name: 'Iced Mocha',
    description: 'Two shots, cold milk, house chocolate, and ice. A full dessert drink that doesn\'t apologize.',
    price: 5.75,
    badge: '',
    imageId: 10738363, // glass of coffee with milk over ice
  },
  {
    id: 'sparkling-water',
    category: 'Cold Drinks',
    name: 'Sparkling Water',
    description: 'Still or sparkling. Ask the bar.',
    price: 2.00,
    badge: '',
    imageId: 327090, // close-up of bottle pouring water on glass
  },
  {
    id: 'house-tonic',
    category: 'Cold Drinks',
    name: 'House Tonic',
    description: 'Espresso shot over premium tonic with a dried orange slice. Bitter, bright, and unexpected.',
    price: 5.25,
    badge: 'House Favorite',
    imageId: 13887363, // glass beside bottle of sparkling water
  },
  {
    id: 'matcha-latte-iced',
    category: 'Cold Drinks',
    name: 'Matcha Latte (Iced)',
    description: 'Ceremonial grade matcha whisked and poured over cold oat milk and ice.',
    price: 5.50,
    badge: 'Popular',
    imageId: 5946969, // woman holding glass of iced matcha latte
  },
  {
    id: 'seasonal-agua-fresca',
    category: 'Cold Drinks',
    name: 'Seasonal Agua Fresca',
    description: 'Fresh fruit agua fresca made in-house. Rotating with the season. Ask what\'s available.',
    price: 4.00,
    badge: 'Seasonal',
    imageId: 2227126, // top view photo of matcha/colourful drinks
  },

  // ── Pastries ────────────────────────────────────────────────────
  {
    id: 'butter-croissant',
    category: 'Pastries',
    name: 'Butter Croissant',
    description: 'Laminated in-house and baked each morning. Shatters on the outside, soft in the middle.',
    price: 3.50,
    badge: 'House Favorite',
    imageId: 19296861, // delicious croissant close-up
  },
  {
    id: 'almond-croissant',
    category: 'Pastries',
    name: 'Almond Croissant',
    description: 'Day-old croissant soaked in almond syrup, filled with frangipane, and baked again. Dense and rich.',
    price: 4.25,
    badge: 'Popular',
    imageId: 3892469, // close-up photo of croissant
  },
  {
    id: 'pain-au-chocolat',
    category: 'Pastries',
    name: 'Pain au Chocolat',
    description: 'Two dark chocolate batons tucked into laminated dough. Served warm.',
    price: 4.00,
    badge: 'Popular',
    imageId: 890578, // chocolate bread on white ceramic plate
  },
  {
    id: 'morning-bun',
    category: 'Pastries',
    name: 'Morning Bun',
    description: 'Orange-scented laminated dough rolled in cinnamon sugar. Crisp edges, soft center.',
    price: 4.00,
    badge: '',
    imageId: 267308, // cinnamon roll on plate
  },
  {
    id: 'cardamom-knot',
    category: 'Pastries',
    name: 'Cardamom Knot',
    description: 'Yeasted dough filled with cardamom butter, twisted and baked with pearl sugar. Scandinavian and unpretentious.',
    price: 3.75,
    badge: 'House Favorite',
    imageId: 1387444, // person taking photo of croissant bread — rustic bakery
  },
  {
    id: 'banana-bread',
    category: 'Pastries',
    name: 'Banana Bread',
    description: 'Dense, moist, and not too sweet. Made with overripe bananas and a pinch of sea salt.',
    price: 3.50,
    badge: '',
    imageId: 7966375, // pastry chef making / baking process shot
  },
  {
    id: 'seasonal-galette',
    category: 'Pastries',
    name: 'Seasonal Galette',
    description: 'Rustic open-face tart with seasonal fruit and almond cream. Changes monthly.',
    price: 5.00,
    badge: 'Seasonal',
    imageId: 10819659, // baked cookies and pastry on plate
  },
  {
    id: 'dark-chocolate-cookie',
    category: 'Pastries',
    name: 'Dark Chocolate Cookie',
    description: 'Thick, baked with 70% chocolate chunks and finished with flaky sea salt. One per customer.',
    price: 3.25,
    badge: 'Popular',
    imageId: 5386663, // chocolate brownie on white ceramic plate
  },
  {
    id: 'kouign-amann',
    category: 'Pastries',
    name: 'Kouign-Amann',
    description: 'Caramelized butter cake with a crackling top. Simple, brutal, and worth it.',
    price: 4.50,
    badge: '',
    imageId: 11538110, // croissant on newspaper — rustic, caramelised look
  },

  // ── Sandwiches ──────────────────────────────────────────────────
  {
    id: 'egg-aged-cheddar',
    category: 'Sandwiches',
    name: 'Egg & Aged Cheddar',
    description: 'Scrambled egg and sharp aged cheddar on a toasted English muffin. Available until 11am.',
    price: 7.50,
    badge: 'Popular',
    imageId: 566566, // pastry and boiled egg on plate — egg breakfast
  },
  {
    id: 'bacon-egg-cheddar',
    category: 'Sandwiches',
    name: 'Bacon Egg & Cheddar',
    description: 'Same as above with two strips of thick-cut bacon. Ask for hot sauce.',
    price: 8.50,
    badge: 'House Favorite',
    imageId: 4552133, // pancake sandwich with egg and avocado — breakfast sandwich
  },
  {
    id: 'avocado-toast',
    category: 'Sandwiches',
    name: 'Avocado Toast',
    description: 'Sourdough toast with smashed avocado, lemon, flaky salt, and chili flake. Add a poached egg for £2.',
    price: 8.00,
    badge: 'Popular',
    imageId: 1656685, // avocado toast
  },
  {
    id: 'smoked-salmon-bagel',
    category: 'Sandwiches',
    name: 'Smoked Salmon Bagel',
    description: 'Everything bagel with cream cheese, smoked salmon, capers, red onion, and dill.',
    price: 10.50,
    badge: '',
    imageId: 3957501, // cream cheese with smoked salmon bagel sandwich
  },
  {
    id: 'ham-gruyere',
    category: 'Sandwiches',
    name: 'Ham & Gruyère',
    description: 'Thinly sliced ham and aged Gruyère on a toasted baguette with whole grain mustard.',
    price: 9.50,
    badge: 'House Favorite',
    imageId: 17780276, // toasted sandwich with ham and cheese
  },
  {
    id: 'mushroom-brie',
    category: 'Sandwiches',
    name: 'Mushroom & Brie',
    description: 'Sautéed wild mushrooms with brie on sourdough. Served open face. Vegetarian.',
    price: 9.00,
    badge: '',
    imageId: 4109946, // close-up photo of cheese (brie)
  },
  {
    id: 'turkey-swiss',
    category: 'Sandwiches',
    name: 'Turkey & Swiss',
    description: 'Sliced turkey, Swiss cheese, arugula, and mayo on multigrain. Clean and unfussy.',
    price: 9.00,
    badge: '',
    imageId: 17498978, // a baguette sandwich on a plate
  },
  {
    id: 'caprese',
    category: 'Sandwiches',
    name: 'Caprese',
    description: 'Fresh mozzarella, heirloom tomato, basil, and a drizzle of good olive oil on ciabatta. Seasonal.',
    price: 8.50,
    badge: 'Seasonal',
    imageId: 6169448, // close-up photo of delicious dish
  },
  {
    id: 'prosciutto-fig',
    category: 'Sandwiches',
    name: 'Prosciutto & Fig',
    description: 'Prosciutto di Parma with fig jam, brie, and arugula on a toasted roll.',
    price: 11.00,
    badge: 'House Favorite',
    imageId: 15110224, // ham and cheese toasts — prosciutto-style
  },
]
