export const CURRENCIES = {
  USD: { code: 'USD', symbol: '$', rate: 1 },
  GBP: { code: 'GBP', symbol: '£', rate: 0.79 },
  EUR: { code: 'EUR', symbol: '€', rate: 0.92 },
  NOK: { code: 'NOK', symbol: 'kr ', rate: 10.8 },
  CAD: { code: 'CAD', symbol: 'CA$', rate: 1.38 },
};

export function formatMoney(usdAmount, currencyCode = 'USD', { decimals = 2 } = {}) {
  const currency = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const converted = usdAmount * currency.rate;
  if (currencyCode === 'NOK') {
    return `${currency.symbol}${Math.round(converted).toLocaleString('en-US')}`;
  }
  const formatted = decimals === 0 ? Math.round(converted).toString() : converted.toFixed(decimals);
  return `${currency.symbol}${formatted}`;
}

export const PAPER_OPTIONS = [
  { id: 'budget', label: 'Budget Art Paper', addUsd: 0, gsm: '200gsm Matte Satin' },
  { id: 'giclee', label: 'Giclée Fine Art Paper', addUsd: 25, gsm: '308gsm Archival Cotton' },
  { id: 'hahnemuhle', label: 'Hahnemühle Photo Rag', addUsd: 45, gsm: '310gsm Museum Rag' },
];

export const SIZE_OPTIONS = [
  { id: 'a3', label: '11.7 × 16.5" (A3)', short: 'A3', addUsd: 0 },
  { id: 'a2', label: '16.5 × 23.4" (A2)', short: 'A2', addUsd: 35 },
  { id: 'a1', label: '23.4 × 33.1" (A1)', short: 'A1', addUsd: 75 },
  { id: 'a0', label: '33.1 × 46.8" (A0)', short: 'A0', addUsd: 135 },
];

export const SIGNATURE_OPTIONS = [
  { id: 'unsigned', label: 'Unsigned', addUsd: 0 },
  { id: 'signed', label: 'Signed and Numbered', addUsd: 30 },
];

export const FRAME_OPTIONS = [
  { id: 'unframed', label: 'Unframed', addUsd: 0 },
  { id: 'classic', label: 'Classic frame', addUsd: 55 },
  { id: 'canvas', label: 'Framed canvas', addUsd: 85 },
];

export const FRAME_COLOURS = [
  { id: 'black', label: 'Black', hex: '#141413' },
  { id: 'white', label: 'White', hex: '#f5f4f0' },
];

export const galleryCollections = [
  {
    slug: 'arrival-studies',
    title: 'Arrival Studies',
    description:
      'Foundational studies in presence, horizon, and salt air. Bold brushwork and quiet portraiture staged at the opening arc of the circular gallery.',
    year: '2026',
  },
  {
    slug: 'land-and-horizon',
    title: 'Land & Horizon',
    description:
      'Atmospheric landscapes exploring morning mist, coastal stone geometry, and luminous alpine ridges across large-format studio editions.',
    year: '2026',
  },
  {
    slug: 'tidal-and-canyon',
    title: 'Tidal & Canyon',
    description:
      'Mineral pigments, shifting currents, and nocturnal horizons balancing raw earth textures against luminous sky gradients.',
    year: '2026',
  },
  {
    slug: 'atmospheric-finale',
    title: 'Atmospheric Finale',
    description:
      'Closing series focused on color fields, cloud formations, and sculptural warmth designed as anchor pieces for living spaces.',
    year: '2026',
  },
];

// 7 curated open-access paintings from the National Gallery of Art (nga.gov/artworks)
export const wallArtworks = [
  {
    slug: 'rembrandt-self-portrait',
    collectionSlug: 'arrival-studies',
    collectionTitle: 'Arrival Studies',
    url: 'https://api.nga.gov/iiif/5dc133fb-5304-4ccb-b715-9361f638f281/full/!900,900/0/default.jpg',
    palette: ['#1e1814', '#7a5a40', '#d8c2a5'],
    width: 4.07,
    height: 5.2,
    title: 'Self-Portrait (1659)',
    desc: 'Rembrandt van Rijn · Oil on canvas, 1659.',
    blurb:
      'Commanding Dutch Golden Age self-portrait emerging from warm sable shadows, sculpted with luminous impasto and quiet psychological depth.',
    priceUsd: 95,
    editionSize: 100,
    location: 'Inner wall',
  },
  {
    slug: 'palmer-river',
    collectionSlug: 'land-and-horizon',
    collectionTitle: 'Land & Horizon',
    url: 'https://api.nga.gov/iiif/4213b1a0-1c20-48e6-add3-63973d82c62f/full/!900,900/0/default.jpg',
    palette: ['#222e22', '#6b7e62', '#d7e0e6'],
    width: 5.74,
    height: 4.0,
    title: 'Palmer River',
    desc: 'Edward Mitchell Bannister · Oil on canvas, 1885.',
    blurb:
      'Luminous Tonalist riverbank framed by deep forest greens, wildflower grasses, and hazy blue hills receding into calm afternoon light.',
    priceUsd: 85,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'skiffs-caillebotte',
    collectionSlug: 'tidal-and-canyon',
    collectionTitle: 'Tidal & Canyon',
    url: 'https://api.nga.gov/iiif/3313430c-1c8b-4b56-9563-7b20a070c6ef/full/!900,900/0/default.jpg',
    palette: ['#212e2a', '#4f7a85', '#e4e0d2'],
    width: 5.24,
    height: 4.0,
    title: 'Skiffs',
    desc: 'Gustave Caillebotte · Oil on canvas, 1877.',
    blurb:
      'Sunlit Impressionist perspective gliding along the shimmering Yerres river, balancing crisp wooden oar strokes against drifting bank reflections.',
    priceUsd: 90,
    editionSize: 100,
    location: 'Inner wall',
  },
  {
    slug: 'the-boating-party',
    collectionSlug: 'arrival-studies',
    collectionTitle: 'Arrival Studies',
    url: 'https://api.nga.gov/iiif/f8b6727d-6998-4f2a-9708-8694b9c69f54/full/!900,900/0/default.jpg',
    palette: ['#18294a', '#59947b', '#efe6c9'],
    width: 5.22,
    height: 4.0,
    title: 'The Boating Party',
    desc: 'Mary Cassatt · Oil on canvas, 1893/1894.',
    blurb:
      'Bold planes of midnight blue, lime green, and warm sunlit cream capture a poised Mediterranean crossing inspired by Japanese woodblock framing.',
    priceUsd: 95,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'crawford-notch-cole',
    collectionSlug: 'land-and-horizon',
    collectionTitle: 'Land & Horizon',
    url: 'https://api.nga.gov/iiif/47966446-8944-44fa-9166-be2c68bbc30a/full/!900,900/0/default.jpg',
    palette: ['#2b261d', '#8c693e', '#d9dde0'],
    width: 6.14,
    height: 4.0,
    title: 'A View of the Mountain Pass Called the Notch of the White Mountains (Crawford Notch)',
    desc: 'Thomas Cole · Oil on canvas, 1839.',
    blurb:
      'Sweeping Hudson River School vista pairing storm-cleared autumn peaks and rugged pine valleys with luminous atmospheric distance.',
    priceUsd: 90,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'laocoon-el-greco',
    collectionSlug: 'tidal-and-canyon',
    collectionTitle: 'Tidal & Canyon',
    url: 'https://api.nga.gov/iiif/b9047a35-7e24-45bc-bd99-ea19137bc724/full/!900,900/0/default.jpg',
    palette: ['#25282c', '#7c7e70', '#d8d6cb'],
    width: 5.03,
    height: 4.0,
    title: 'Laocoön',
    desc: 'El Greco (Domenikos Theotokopoulos) · Oil on canvas, c. 1610/1614.',
    blurb:
      'Dramatic Mannerist twilight storm breaking over Toledo as sculptural figures writhe against electric slate clouds and silvery earth tones.',
    priceUsd: 95,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'four-dancers-degas',
    collectionSlug: 'atmospheric-finale',
    collectionTitle: 'Atmospheric Finale',
    url: 'https://api.nga.gov/iiif/8677586b-668f-42c9-b76c-f4ab7bdac80d/full/!900,900/0/default.jpg',
    palette: ['#2c3430', '#a65432', '#e0d2ba'],
    width: 4.8,
    height: 4.02,
    title: 'Four Dancers',
    desc: 'Edgar Degas · Oil on canvas, c. 1899.',
    blurb:
      'Choreographed rhythm of russet hair, glowing stage light, and airy emerald tutus painted in late Impressionist layered strokes.',
    priceUsd: 95,
    editionSize: 100,
    location: 'Outer wall',
  },
];

// 6 additional curated open-access paintings from the National Gallery of Art (nga.gov/artworks)
export const floorArtworks = [
  {
    slug: 'marquesa-de-pontejos',
    collectionSlug: 'arrival-studies',
    collectionTitle: 'Arrival Studies',
    url: 'https://api.nga.gov/iiif/299ddaef-0a69-4a23-96dc-71d7f1ee6112/full/!900,900/0/default.jpg',
    palette: ['#3d3d38', '#9ea29e', '#ebe6dc'],
    width: 3.13,
    height: 5.2,
    title: 'The Marquesa de Pontejos',
    desc: 'Francisco Goya · Oil on canvas, c. 1786.',
    blurb:
      'Elegant full-length portrait in silvery-gray silk and blush rose ribbons, accompanied by a poised pug against a soft misty park backdrop.',
    priceUsd: 90,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'first-snow-veneux-nadon',
    collectionSlug: 'land-and-horizon',
    collectionTitle: 'Land & Horizon',
    url: 'https://api.nga.gov/iiif/391cb2aa-b6d1-4417-979c-9e29337ce027/full/!900,900/0/default.jpg',
    palette: ['#3f444a', '#9ea9b5', '#eef0f2'],
    width: 5.34,
    height: 4.0,
    title: 'First Snow at Veneux-Nadon',
    desc: 'Alfred Sisley · Oil on canvas, 1878.',
    blurb:
      'Quiet winter Impressionist lane dusted with fresh snow, balancing pearlescent gray skies against warm ochre garden walls.',
    priceUsd: 85,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'weasels-at-play',
    collectionSlug: 'tidal-and-canyon',
    collectionTitle: 'Tidal & Canyon',
    url: 'https://api.nga.gov/iiif/726ce5a3-7af2-455e-a82b-21ab9cfddd31/full/!900,900/0/default.jpg',
    palette: ['#28303b', '#c26b7a', '#dfd68c'],
    width: 3.43,
    height: 5.2,
    title: 'Weasels at Play',
    desc: 'Franz Marc · Oil on canvas, 1911.',
    blurb:
      'Vibrant German Expressionist rhythm of arching boughs and vivid pink, blue, and golden-yellow harmonies infused with playful motion.',
    priceUsd: 85,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'la-grotte-de-la-loue',
    collectionSlug: 'tidal-and-canyon',
    collectionTitle: 'Tidal & Canyon',
    url: 'https://api.nga.gov/iiif/d29a9fab-00cd-4f39-868c-69cbe2d61c72/full/!900,900/0/default.jpg',
    palette: ['#1a1916', '#5e5b4e', '#a9b5b2'],
    width: 5.29,
    height: 4.0,
    title: 'La Grotte de la Loue',
    desc: 'Gustave Courbet · Oil on canvas, 1864.',
    blurb:
      'Sculptural palette-knife limestone cliffs frame a shadowy grotto opening onto cool river water in bold Realist relief.',
    priceUsd: 90,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'cloud-study-stormy-sunset',
    collectionSlug: 'atmospheric-finale',
    collectionTitle: 'Atmospheric Finale',
    url: 'https://api.nga.gov/iiif/83544e9a-2499-4d42-aeb1-62dbc2c2392b/full/!900,900/0/default.jpg',
    palette: ['#2a2c33', '#9e7d6c', '#e6dfd5'],
    width: 5.65,
    height: 4.0,
    title: 'Cloud Study: Stormy Sunset',
    desc: 'John Constable · Oil on paper on canvas, 1821–1822.',
    blurb:
      'Expressive meteorological sky study capturing turbulent twilight cloud banks streaked with ember glow and slate blue.',
    priceUsd: 85,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'large-vase-with-flowers-redon',
    collectionSlug: 'atmospheric-finale',
    collectionTitle: 'Atmospheric Finale',
    url: 'https://api.nga.gov/iiif/2e81c5f6-da7d-4a4d-932c-ad5f7f5ce9bc/full/!900,900/0/default.jpg',
    palette: ['#2b2c2a', '#9c527a', '#e8d8b7'],
    width: 3.91,
    height: 5.2,
    title: 'Large Vase with Flowers',
    desc: 'Odilon Redon · Oil on canvas, c. 1912.',
    blurb:
      'Dreamlike Symbolist bouquet erupting in jewel-bright coral, turquoise, violet, and gold against a softly glowing atmospheric ground.',
    priceUsd: 90,
    editionSize: 100,
    location: 'Inner wall',
  },
];

// 25 curated public-domain open-access paintings from the National Gallery of Art (nga.gov/artworks),
// spanning antiquity, Renaissance, Dutch Golden Age, Qing China, Romanticism, Impressionism, and Early Modernism.
export const extraGalleryFrames = [
  {
    slug: 'ginevra-de-benci',
    collectionSlug: 'arrival-studies',
    collectionTitle: 'Arrival Studies',
    url: 'https://api.nga.gov/iiif/8f29e3c9-a289-4d53-abf0-31a66e9e98fa/full/!900,900/0/default.jpg',
    palette: ['#241c17', '#8c6946', '#d9d3c3'],
    width: 5.04,
    height: 5.2,
    title: "Ginevra de' Benci",
    desc: 'Leonardo da Vinci · Oil on panel, c. 1474/1478.',
    blurb:
      'Renaissance portrait of a young Florentine noblewoman framed by copper-toned juniper leaves and a hazy blue river valley. Subtle sfumato modeling gives quiet psychological stillness to her gaze.',
    priceUsd: 95,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'woman-with-a-parasol',
    collectionSlug: 'arrival-studies',
    collectionTitle: 'Arrival Studies',
    url: 'https://api.nga.gov/iiif/99758d9d-c10b-4d02-a198-7e49afb1f3a6/full/!900,900/0/default.jpg',
    palette: ['#2f4959', '#7da8c9', '#eef3f7'],
    width: 4.2,
    height: 5.2,
    title: 'Woman with a Parasol — Madame Monet and Her Son',
    desc: 'Claude Monet · Oil on canvas, 1875.',
    blurb:
      'Viewed from low on a sunlit hillside, billowing clouds and a moss-green parasol catch the summer breeze in lively, spontaneous Impressionist brushwork.',
    priceUsd: 90,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'van-gogh-self-portrait',
    collectionSlug: 'arrival-studies',
    collectionTitle: 'Arrival Studies',
    url: 'https://api.nga.gov/iiif/54ee6643-e0f9-4b92-a1d2-441e5108724d/full/!900,900/0/default.jpg',
    palette: ['#182d4a', '#b85a2d', '#cfd8df'],
    width: 3.99,
    height: 5.2,
    title: 'Self-Portrait (1889)',
    desc: 'Vincent van Gogh · Oil on canvas, 1889.',
    blurb:
      'Electric cobalt and azure strokes orbit the painter in a vivid blue smock, balancing fiery russet tones against luminous emerald shadows.',
    priceUsd: 95,
    editionSize: 100,
    location: 'Inner wall',
  },
  {
    slug: 'northern-landscape-spring',
    collectionSlug: 'land-and-horizon',
    collectionTitle: 'Land & Horizon',
    url: 'https://api.nga.gov/iiif/40bb6453-0326-4377-8ffd-872226a0e5d8/full/!900,900/0/default.jpg',
    palette: ['#2c2a29', '#7d8a96', '#dce2e6'],
    width: 5.56,
    height: 4.0,
    title: 'Northern Landscape, Spring',
    desc: 'Caspar David Friedrich · Oil on canvas, c. 1825.',
    blurb:
      'Expansive German Romantic terrain where melting winter snow clings to rolling ridges beneath a serene slate-blue mountain horizon.',
    priceUsd: 80,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'buffalo-trail-impending-storm',
    collectionSlug: 'land-and-horizon',
    collectionTitle: 'Land & Horizon',
    url: 'https://api.nga.gov/iiif/8681fef5-68c8-4449-9a71-4722f0bc2899/full/!900,900/0/default.jpg',
    palette: ['#1b232e', '#6f624c', '#e6dfd0'],
    width: 6.15,
    height: 3.66,
    title: 'Buffalo Trail: The Impending Storm',
    desc: 'Albert Bierstadt · Oil on canvas, 1869.',
    blurb:
      'Towering tempest clouds gather above a golden meadow as raking light glances off a crossing river and wind-whipped frontier trees.',
    priceUsd: 85,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'montagne-sainte-victoire',
    collectionSlug: 'land-and-horizon',
    collectionTitle: 'Land & Horizon',
    url: 'https://api.nga.gov/iiif/ab3bbe10-cfa7-479b-86df-d13a476e975c/full/!900,900/0/default.jpg',
    palette: ['#4b5848', '#8d9ec4', '#f2ece1'],
    width: 5.48,
    height: 4.0,
    title: 'Montagne Sainte-Victoire, from near Gardanne',
    desc: 'Paul Cézanne · Oil on canvas, c. 1887.',
    blurb:
      'Constructive Provençal planes of terracotta rooftops, ochre hills, and icy indigo mountain contours punctuated by luminous breathing ground.',
    priceUsd: 85,
    editionSize: 100,
    location: 'Inner wall',
  },
  {
    slug: 'tropical-forest-with-monkeys',
    collectionSlug: 'land-and-horizon',
    collectionTitle: 'Land & Horizon',
    url: 'https://api.nga.gov/iiif/95f1ff73-c4e9-45d4-ae3a-79837c4926d8/full/!900,900/0/default.jpg',
    palette: ['#1c3626', '#60854b', '#dbe8ee'],
    width: 5.01,
    height: 4.0,
    title: 'Tropical Forest with Monkeys',
    desc: 'Henri Rousseau · Oil on canvas, 1910.',
    blurb:
      'Lush overlapping botanical canopies in deep emerald and olive frame playful figures and bright orange blossoms under a clear tropical sky.',
    priceUsd: 85,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'breezing-up-a-fair-wind',
    collectionSlug: 'tidal-and-canyon',
    collectionTitle: 'Tidal & Canyon',
    url: 'https://api.nga.gov/iiif/406b5d56-d196-4bb0-b2e0-5a2f6fd52d0a/full/!900,900/0/default.jpg',
    palette: ['#1c3035', '#5d8392', '#ebe7de'],
    width: 6.15,
    height: 3.87,
    title: 'Breezing Up (A Fair Wind)',
    desc: 'Winslow Homer · Oil on canvas, 1873–1876.',
    blurb:
      'A classic maritime study of wind-filled canvas and whitecapped Atlantic swells, alive with salty spray and sunlit coastal motion.',
    priceUsd: 90,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'seascape-at-port-en-bessin',
    collectionSlug: 'tidal-and-canyon',
    collectionTitle: 'Tidal & Canyon',
    url: 'https://api.nga.gov/iiif/f395c5e5-6711-487e-8c1b-747c698d1ef9/full/!900,900/0/default.jpg',
    palette: ['#3d4a3a', '#6ea4bf', '#f0e7d6'],
    width: 4.97,
    height: 4.0,
    title: 'Seascape at Port-en-Bessin, Normandy',
    desc: 'Georges Seurat · Oil on canvas, 1888.',
    blurb:
      'Pointillist layers of lilac, turquoise, grass green, and warm peach shimmer across coastal headlands and a tranquil Normandy tide.',
    priceUsd: 85,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'the-harbor-at-lorient',
    collectionSlug: 'tidal-and-canyon',
    collectionTitle: 'Tidal & Canyon',
    url: 'https://api.nga.gov/iiif/bf6c7c73-82e8-4ef7-8ac8-71920c8eb2b9/full/!900,900/0/default.jpg',
    palette: ['#3d3832', '#8aa3b8', '#efeae1'],
    width: 6.15,
    height: 3.65,
    title: 'The Harbor at Lorient',
    desc: 'Berthe Morisot · Oil on canvas, 1869.',
    blurb:
      'Perched along a sunlit stone quay, delicate Impressionist strokes trace anchored masts, watery reflections, and breezy harbor light.',
    priceUsd: 80,
    editionSize: 100,
    location: 'Inner wall',
  },
  {
    slug: 'fatata-te-miti-by-the-sea',
    collectionSlug: 'tidal-and-canyon',
    collectionTitle: 'Tidal & Canyon',
    url: 'https://api.nga.gov/iiif/4f9268d4-c250-4dd8-9bee-d08d8942b8d1/full/!900,900/0/default.jpg',
    palette: ['#242c2a', '#297a73', '#e5a474'],
    width: 5.41,
    height: 4.0,
    title: 'Fatata te Miti (By the Sea)',
    desc: 'Paul Gauguin · Oil on canvas, 1892.',
    blurb:
      'Bold chromatic fields of emerald surf, violet sand, and vermilion blossom celebrate rhythmic Polynesian coastal light.',
    priceUsd: 90,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'cattleya-orchid-and-hummingbirds',
    collectionSlug: 'tidal-and-canyon',
    collectionTitle: 'Tidal & Canyon',
    url: 'https://api.nga.gov/iiif/0dde1c3c-6c08-431d-85e2-7288c2c93f26/full/!900,900/0/default.jpg',
    palette: ['#232a1d', '#9e5a88', '#e5e0d4'],
    width: 5.27,
    height: 4.0,
    title: 'Cattleya Orchid and Three Hummingbirds',
    desc: 'Martin Johnson Heade · Oil on wood, 1871.',
    blurb:
      'Jewel-toned hummingbirds and an amethyst orchid emerge with botanical precision against misty Brazilian rainforest foliage.',
    priceUsd: 80,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'keelmen-heaving-in-coals-by-moonlight',
    collectionSlug: 'atmospheric-finale',
    collectionTitle: 'Atmospheric Finale',
    url: 'https://api.nga.gov/iiif/c1e33e8d-ffe4-4d20-a267-87ffcf94f7ce/full/!900,900/0/default.jpg',
    palette: ['#1c2026', '#c97e38', '#f1e5c8'],
    width: 5.39,
    height: 4.0,
    title: 'Keelmen Heaving in Coals by Moonlight',
    desc: 'J.M.W. Turner · Oil on canvas, 1835.',
    blurb:
      'Silvery moonlight and incandescent amber braziers ignite the night harbor in swirling Romantic washes of mist and reflection.',
    priceUsd: 95,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'people-by-the-blue-lake',
    collectionSlug: 'atmospheric-finale',
    collectionTitle: 'Atmospheric Finale',
    url: 'https://api.nga.gov/iiif/72f706d6-0de4-418d-87fa-95dd1c13578c/full/!900,900/0/default.jpg',
    palette: ['#1e2736', '#c96b3b', '#e7d5a8'],
    width: 4.21,
    height: 5.2,
    title: 'People by the Blue Lake',
    desc: 'August Macke · Oil on canvas, 1913.',
    blurb:
      'Geometric Expressionist color chords of cobalt blue, terracotta orange, and emerald green transform strollers beside water into pure rhythm.',
    priceUsd: 85,
    editionSize: 100,
    location: 'Inner wall',
  },
  {
    slug: 'the-seine-tanner',
    collectionSlug: 'atmospheric-finale',
    collectionTitle: 'Atmospheric Finale',
    url: 'https://api.nga.gov/iiif/ed0b70d3-a43b-4a00-89ac-657b7e396689/full/!900,900/0/default.jpg',
    palette: ['#322838', '#c48668', '#f4d9a8'],
    width: 5.62,
    height: 4.0,
    title: 'The Seine',
    desc: 'Henry Ossawa Tanner · Oil on canvas, c. 1902.',
    blurb:
      'Plum silhouettes along the Paris skyline dissolve into glowing peach and butter-yellow twilight reflections across quiet river water.',
    priceUsd: 85,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'woman-holding-a-balance',
    collectionSlug: 'arrival-studies',
    collectionTitle: 'Arrival Studies',
    url: 'https://api.nga.gov/iiif/c948cf32-e6c7-41a0-a053-0ad0562960c4/full/!900,900/0/default.jpg',
    palette: ['#1f2228', '#46617d', '#e4d5b6'],
    width: 4.6,
    height: 5.2,
    title: 'Woman Holding a Balance',
    desc: 'Johannes Vermeer · Oil on canvas, c. 1664.',
    blurb:
      'Quiet Dutch Golden Age interior bathed in cool side-window light, pairing peacock-blue velvet and gleaming pearls with serene poise.',
    priceUsd: 95,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'girl-in-a-green-blouse',
    collectionSlug: 'arrival-studies',
    collectionTitle: 'Arrival Studies',
    url: 'https://api.nga.gov/iiif/11de4474-0a05-4aaf-a8a0-827c9190d9bd/full/!900,900/0/default.jpg',
    palette: ['#4d2c1b', '#5d8a6d', '#e8c49a'],
    width: 3.1,
    height: 5.61,
    title: 'Girl in a Green Blouse',
    desc: 'Amedeo Modigliani · Oil on canvas, 1917.',
    blurb:
      'Elongated modernist contours and cool mint-green brushwork set against warm honey-amber walls in calm sculptural balance.',
    priceUsd: 85,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'square-of-saint-marks-venice',
    collectionSlug: 'land-and-horizon',
    collectionTitle: 'Land & Horizon',
    url: 'https://api.nga.gov/iiif/c25be5bf-4592-4102-a908-17082b19542d/full/!900,900/0/default.jpg',
    palette: ['#3d3128', '#b8947a', '#dce8ef'],
    width: 5.4,
    height: 4.0,
    title: "The Square of Saint Mark's, Venice",
    desc: 'Canaletto · Oil on canvas, 1742/1744.',
    blurb:
      'Crisp 18th-century Venetian veduta sweeping across sunlit marble paving, domed arches, and shimmering lagoon horizons.',
    priceUsd: 85,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'procession-by-a-lake',
    collectionSlug: 'land-and-horizon',
    collectionTitle: 'Land & Horizon',
    url: 'https://api.nga.gov/iiif/1602b606-20ed-4862-b795-b962903a6e11/full/!900,900/0/default.jpg',
    palette: ['#38362a', '#9c7d52', '#c8d6d9'],
    width: 5.91,
    height: 4.0,
    title: 'Procession by a Lake',
    desc: 'Chinese Qing Dynasty · Oil on fabric, 19th century.',
    blurb:
      'Elevated bird’s-eye composition of arching stone bridges, festive lantern banners, and pale blue mountain ridges across misty water.',
    priceUsd: 80,
    editionSize: 100,
    location: 'Outer wall',
  },
  {
    slug: 'simplon-pass-sargent',
    collectionSlug: 'land-and-horizon',
    collectionTitle: 'Land & Horizon',
    url: 'https://api.nga.gov/iiif/482e9978-5e15-4947-bf8b-67275347b13d/full/!900,900/0/default.jpg',
    palette: ['#2e3b4e', '#8d837d', '#e9edf2'],
    width: 5.16,
    height: 4.0,
    title: 'Simplon Pass',
    desc: 'John Singer Sargent · Oil on canvas, 1911.',
    blurb:
      'Dashing alpine brushstrokes capture sunlit granite boulders, lavender shadows, and a towering backlit peak beneath deep crystal sky.',
    priceUsd: 85,
    editionSize: 100,
    location: 'Inner wall',
  },
  {
    slug: 'el-rio-de-luz',
    collectionSlug: 'tidal-and-canyon',
    collectionTitle: 'Tidal & Canyon',
    url: 'https://api.nga.gov/iiif/9d96691b-10b2-44c9-8670-a642e0cd9ce2/full/!900,900/0/default.jpg',
    palette: ['#20261b', '#75685b', '#ebd9d4'],
    width: 6.15,
    height: 3.98,
    title: 'El Rio de Luz (The River of Light)',
    desc: 'Frederic Edwin Church · Oil on canvas, 1877.',
    blurb:
      'Dense tropical jungle banks open onto a luminous, mauve-lit river gorge where distant mist and golden sunlight merge.',
    priceUsd: 90,
    editionSize: 100,
    location: 'Inner wall',
  },
  {
    slug: 'dunes-by-the-sea',
    collectionSlug: 'tidal-and-canyon',
    collectionTitle: 'Tidal & Canyon',
    url: 'https://api.nga.gov/iiif/325a5f6f-0f8d-42af-9710-297ef32df080/full/!900,900/0/default.jpg',
    palette: ['#23281d', '#7c7b6a', '#dfe4e6'],
    width: 5.44,
    height: 4.0,
    title: 'Dunes by the Sea',
    desc: 'Jacob van Ruisdael · Oil on panel, 1648.',
    blurb:
      'Sweeping North Sea cloudscapes tower above windswept coastal dunes, swirling steel-blue ripples, and distant sails.',
    priceUsd: 80,
    editionSize: 100,
    location: 'Inner wall',
  },
  {
    slug: 'baby-cradle-klimt',
    collectionSlug: 'atmospheric-finale',
    collectionTitle: 'Atmospheric Finale',
    url: 'https://api.nga.gov/iiif/c9129cd8-4893-443a-ac43-8a64fdab5852/full/!900,900/0/default.jpg',
    palette: ['#2d423a', '#4f85a6', '#ebe6d8'],
    width: 5.16,
    height: 5.2,
    title: 'Baby (Cradle)',
    desc: 'Gustav Klimt · Oil on canvas, 1917/1918.',
    blurb:
      'Kaleidoscopic tapestry of turquoise, royal blue, coral pink, and butter yellow patterns rising from a soft sage-green ground.',
    priceUsd: 95,
    editionSize: 100,
    location: 'Inner wall',
  },
  {
    slug: 'glass-and-checkerboard',
    collectionSlug: 'atmospheric-finale',
    collectionTitle: 'Atmospheric Finale',
    url: 'https://api.nga.gov/iiif/d4ca2b12-bdf1-4360-a3de-4fb2b1927481/full/!900,900/0/default.jpg',
    palette: ['#232426', '#b8623d', '#dce0df'],
    width: 5.36,
    height: 4.0,
    title: 'Glass and Checkerboard',
    desc: 'Juan Gris · Oil on wood, c. 1917.',
    blurb:
      'Crisp Synthetic Cubist architecture of burnt orange, mint green, charcoal, and light sky blue planes balanced in geometric harmony.',
    priceUsd: 85,
    editionSize: 100,
    location: 'Inner wall',
  },
  {
    slug: 'imagination-bluemner',
    collectionSlug: 'atmospheric-finale',
    collectionTitle: 'Atmospheric Finale',
    url: 'https://api.nga.gov/iiif/dd134103-b436-467a-8b87-32d5a99ba203/full/!900,900/0/default.jpg',
    palette: ['#181718', '#b83227', '#5a8056'],
    width: 3.8,
    height: 5.2,
    title: 'Imagination',
    desc: 'Oscar F. Bluemner · Casein and watercolor on paper, 1932.',
    blurb:
      'Saturated garnet-red architecture and emerald forms glow intensely against a deep nocturnal sky in bold early American Modernism.',
    priceUsd: 80,
    editionSize: 100,
    location: 'Inner wall',
  },
];

// All 38 shoppable paintings (curated open-access works from the National Gallery of Art)
export const shopArtworks = [...wallArtworks, ...floorArtworks, ...extraGalleryFrames];

// All 38 frames shown in the 3D gallery view (featured opening sequence + remaining 25 NGA works)
export const allGalleryArtworks = [
  wallArtworks[3], // The Boating Party (Mary Cassatt)
  wallArtworks[0], // Self-Portrait (Rembrandt)
  wallArtworks[1], // Palmer River (Edward Mitchell Bannister)
  wallArtworks[4], // Crawford Notch (Thomas Cole)
  wallArtworks[2], // Skiffs (Gustave Caillebotte)
  wallArtworks[5], // Laocoön (El Greco)
  wallArtworks[6], // Four Dancers (Edgar Degas)
  floorArtworks[0], // The Marquesa de Pontejos (Francisco Goya)
  floorArtworks[1], // First Snow at Veneux-Nadon (Alfred Sisley)
  floorArtworks[2], // Weasels at Play (Franz Marc)
  floorArtworks[3], // La Grotte de la Loue (Gustave Courbet)
  floorArtworks[4], // Cloud Study: Stormy Sunset (John Constable)
  floorArtworks[5], // Large Vase with Flowers (Odilon Redon)
  ...extraGalleryFrames,
];

export function getCollectionBySlug(slug) {
  return galleryCollections.find((col) => col.slug === slug) || galleryCollections[0];
}

export function getArtworksByCollection(slug, { includePlaceholders = false } = {}) {
  const source = includePlaceholders ? allGalleryArtworks : shopArtworks;
  return source.filter((art) => art.collectionSlug === slug);
}

export function getArtworkBySlug(collectionSlug, productSlug) {
  return (
    shopArtworks.find(
      (art) => art.collectionSlug === collectionSlug && art.slug === productSlug,
    ) ||
    extraGalleryFrames.find(
      (art) => art.collectionSlug === collectionSlug && art.slug === productSlug,
    ) ||
    shopArtworks.find((art) => art.slug === productSlug) ||
    null
  );
}

// Keep Info (/gallery) page metadata aligned with painting gallery & online print shop
export const chapterSections = [
  {
    id: 'arrival',
    index: '01',
    label: 'Arrival',
    title: 'A circular gallery built for browsing original paintings and editions.',
    description:
      'Step straight into the curved gallery corridor where natural perspective leads your eye from piece to piece.',
  },
  {
    id: 'collection',
    index: '02',
    label: 'Editions',
    title: 'Archival fine art prints crafted for collectors and interiors.',
    description:
      'Every painting in the gallery is available across museum-grade cotton rag papers, multiple formats, and custom solid frames.',
  },
  {
    id: 'immersion',
    index: '03',
    label: 'Walkthrough',
    title: 'Scroll, drag, and step up to any canvas before you collect.',
    description:
      'Inspect brushwork at scale inside the 3D space or browse the full print index in clothesline and editorial list views.',
  },
  {
    id: 'finale',
    index: '04',
    label: 'Studio',
    title: 'Small-batch releases, numbered editions, worldwide shipping.',
    description:
      'Each print run is produced to order with color-calibrated archival inks and protective flat or tube packaging.',
  },
];

export const collectionStats = [
  { value: '38', label: 'Curated paintings' },
  { value: '04', label: 'Curated collections' },
  { value: '100%', label: 'Archival cotton editions' },
];

export const curatorialPrinciples = [
  {
    title: 'Archival Pigment Fidelity',
    body: 'Every print is produced with museum-grade archival inks on 200gsm to 310gsm cotton papers so tonal depth and subtle brushwork stay true for decades.',
  },
  {
    title: 'Gallery-Scale Viewing',
    body: 'Instead of flat thumbnails alone, the 3D circular gallery lets you walk past paintings in sequence, step closer on click, and judge proportions naturally.',
  },
  {
    title: 'Bespoke Framing Options',
    body: 'Order prints unframed, paired with clean Black or White classic solid wood frames, or stretched as ready-to-hang framed canvas editions.',
  },
];

export const immersiveHighlights = [
  {
    title: 'Curated Studio Releases',
    body: 'Each series brings together landscapes, portraiture, and atmospheric color studies ready to anchor living spaces and studios.',
  },
  {
    title: 'Direct Edition Sizing',
    body: 'Choose from A3, A2, A1, and A0 formats with transparent pricing and live multi-currency conversion across the shop.',
  },
  {
    title: 'Protected Global Delivery',
    body: 'Prints ship wrapped in acid-free tissue inside reinforced tubes or custom-fitted gallery crates with tracked international delivery.',
  },
];
