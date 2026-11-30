type SlotBase = {
  alt: string
  ratio: string
  description: string
  size: string
}

// src: null renders the placeholder. Set src and the fields below it to show a real image.
type PlaceholderSlot = SlotBase & { src: null }
type SiteImage = SlotBase & {
  src: string
  width: number
  height: number
  objectPosition: string
  // Rendered width, allowing for the extra width object-fit: cover crops away.
  sizes: string
  // Only for the hero image of a page.
  priority?: boolean
}

export type ImageSlotId =
  | 'home-hero'
  | 'home-hero-2'
  | 'home-hero-3'
  | 'home-hero-4'
  | 'home-hero-5'
  | 'home-who-we-are'
  | 'businesses-hero'
  | 'businesses-prepare'
  | 'providers-hero'
  | 'how-it-works-side'
  | 'about-hero'
  | 'about-office'
  | 'team-member-1'
  | 'team-member-2'
  | 'team-member-3'
  | 'og-image'

export const imageSlots: Record<ImageSlotId, PlaceholderSlot | SiteImage> = {
  'home-hero': {
    src: '/website/home-hero.jpg',
    width: 4032,
    height: 3024,
    alt: '',
    objectPosition: 'center',
    sizes: '(min-width: 1264px) 560px, (min-width: 901px) 44vw, (min-width: 641px) 585px, 130vw',
    priority: true,
    ratio: '16 / 9',
    description: 'Accra skyline or a business setting in Ghana',
    size: '1920 x 1080',
  },
  'home-hero-2': {
    src: '/website/home-hero-2.jpg',
    width: 5464,
    height: 3070,
    alt: '',
    objectPosition: 'center',
    sizes: '(min-width: 1264px) 560px, (min-width: 901px) 44vw, (min-width: 641px) 585px, 130vw',
    ratio: '16 / 9',
    description: 'Home hero, image 2 of 5',
    size: '1920 x 1080',
  },
  'home-hero-3': {
    src: '/website/home-hero-3.jpg',
    width: 4928,
    height: 3264,
    alt: '',
    objectPosition: 'center',
    sizes: '(min-width: 1264px) 560px, (min-width: 901px) 44vw, (min-width: 641px) 585px, 130vw',
    ratio: '16 / 9',
    description: 'Home hero, image 3 of 5',
    size: '1920 x 1080',
  },
  'home-hero-4': {
    src: '/website/home-hero-4.jpg',
    width: 6240,
    height: 4160,
    alt: '',
    objectPosition: 'center',
    sizes: '(min-width: 1264px) 560px, (min-width: 901px) 44vw, (min-width: 641px) 585px, 130vw',
    ratio: '16 / 9',
    description: 'Home hero, image 4 of 5',
    size: '1920 x 1080',
  },
  'home-hero-5': {
    src: '/website/home-hero-5.jpg',
    width: 5760,
    height: 3840,
    alt: '',
    objectPosition: 'center',
    sizes: '(min-width: 1264px) 560px, (min-width: 901px) 44vw, (min-width: 641px) 585px, 130vw',
    ratio: '16 / 9',
    description: 'Home hero, image 5 of 5',
    size: '1920 x 1080',
  },
  'home-who-we-are': {
    src: '/website/home-who-we-are.jpg',
    width: 6000,
    height: 4000,
    alt: 'Two people at a meeting table with printed charts, notes and phones, one drinking from an orange paper cup',
    objectPosition: 'center',
    sizes: '(min-width: 1264px) 585px, (min-width: 901px) 46vw, (min-width: 641px) 450px, 112vw',
    ratio: '4 / 3',
    description: 'A meeting or working session',
    size: '1200 x 900',
  },
  'businesses-hero': {
    src: '/website/businesses-hero.jpg',
    width: 6000,
    height: 4000,
    alt: '',
    objectPosition: 'center',
    sizes: '(min-width: 1264px) 485px, (min-width: 901px) 37vw, (min-width: 641px) 265px, calc(100vw - 60px)',
    priority: true,
    ratio: '16 / 9',
    description: 'A Ghanaian business at work',
    size: '1920 x 1080',
  },
  'businesses-prepare': {
    src: '/website/businesses-prepare.jpg',
    width: 6720,
    height: 4480,
    alt: 'Hands holding a printed bank statement above other financial documents on a wooden table',
    objectPosition: 'center',
    sizes: '(min-width: 1264px) 585px, (min-width: 901px) 46vw, (min-width: 641px) 450px, 112vw',
    ratio: '4 / 3',
    description: 'Documents, financial review or planning',
    size: '1200 x 900',
  },
  'providers-hero': {
    src: '/website/providers-hero.jpg',
    width: 5090,
    height: 3393,
    alt: '',
    objectPosition: 'center',
    sizes: '(min-width: 1264px) 485px, (min-width: 901px) 37vw, (min-width: 641px) 265px, calc(100vw - 60px)',
    priority: true,
    ratio: '16 / 9',
    description: 'A boardroom or financial district',
    size: '1920 x 1080',
  },
  'how-it-works-side': {
    src: '/website/how-it-works-side.jpg',
    width: 3648,
    height: 5472,
    alt: 'Two people at a wooden table with printed documents, one holding a pen over a page',
    objectPosition: 'center',
    sizes: '(min-width: 1264px) 440px, (min-width: 901px) 35vw, (min-width: 641px) 260px, calc(100vw - 40px)',
    ratio: '3 / 4',
    description: 'A handshake or meeting',
    size: '900 x 1200',
  },
  'about-hero': {
    src: null,
    alt: 'The team or the office',
    ratio: '16 / 9',
    description: 'The team or the office',
    size: '1920 x 1080',
  },
  'about-office': {
    src: '/website/about-office.jpg',
    width: 7360,
    height: 4912,
    alt: 'Bright office with white desks, black mesh chairs, a whiteboard and large windows',
    objectPosition: 'center',
    sizes: '(min-width: 1264px) 585px, (min-width: 901px) 46vw, (min-width: 641px) 450px, 112vw',
    ratio: '4 / 3',
    description: 'Office interior or exterior in Accra',
    size: '1200 x 900',
  },
  'team-member-1': {
    src: null,
    alt: 'Professional portrait',
    ratio: '1 / 1',
    description: 'Professional portrait',
    size: '800 x 800',
  },
  'team-member-2': {
    src: null,
    alt: 'Professional portrait',
    ratio: '1 / 1',
    description: 'Professional portrait',
    size: '800 x 800',
  },
  'team-member-3': {
    src: null,
    alt: 'Professional portrait',
    ratio: '1 / 1',
    description: 'Professional portrait',
    size: '800 x 800',
  },
  'og-image': {
    src: null,
    alt: 'Logo on a plain background',
    ratio: '1200 / 630',
    description: 'Logo on a plain background',
    size: '1200 x 630',
  },
}

// Order of the home hero slideshow.
export const homeHeroSlides: ImageSlotId[] = [
  'home-hero',
  'home-hero-2',
  'home-hero-3',
  'home-hero-4',
  'home-hero-5',
]
