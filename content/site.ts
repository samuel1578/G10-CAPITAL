export const brand = {
  name: 'G10 Capital Partners',
  descriptor: 'Capital facilitation and investor introductions',
  location: 'Accra, Ghana',
  blurb:
    'G10 Capital Partners helps established businesses, financial institutions and project sponsors in Ghana access capital.',
  disclaimer:
    'G10 Capital Partners facilitates introductions. Lenders and investors make all funding decisions.',
  contacts: {
    email: '[hello@yourdomain.com]',
    phone: '[+233 00 000 0000]',
    whatsapp: '[+233 00 000 0000]',
    office: '[Office address], Accra, Ghana',
    linkedin: '[LinkedIn URL]',
  },
} as const

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'For Businesses', href: '/businesses' },
  { label: 'For Capital Providers', href: '/capital-providers' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const

export const legalLinks = [
  { label: 'Privacy Notice', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
  { label: 'Cookie Notice', href: '/cookies' },
] as const

export const services = [
  {
    title: 'Capital introductions',
    icon: '/icons/capital-introductions.png',
    text: 'We clarify the funding need, review the use of funds and the case for repayment or investor returns, and introduce suitable capital providers.',
  },
  {
    title: 'Deal sourcing',
    icon: '/icons/deal-sourcing.png',
    text: 'We use your lending or investment criteria to screen Ghanaian opportunities before introducing them to your team.',
  },
  {
    title: 'Investment readiness',
    icon: '/icons/investment.png',
    text: 'We help growing businesses organise their financial records, governance and compliance documents before meeting capital providers.',
  },
] as const

export const businessServices = [services[0], services[2]] as const

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    text: 'We review the business, its funding objectives and use of funds.',
  },
  {
    number: '02',
    title: 'Prepare',
    text: 'We help organise financials and supporting documents.',
  },
  {
    number: '03',
    title: 'Match',
    text: "We assess the opportunity against each partner's criteria.",
  },
  {
    number: '04',
    title: 'Introduce',
    text: 'We present the opportunity to the relevant decision-maker.',
  },
  {
    number: '05',
    title: 'Follow through',
    text: 'We coordinate information and follow-up as both sides work towards a decision.',
  },
] as const

export const regions = ['Ghana', 'Rest of Africa', 'United States', 'Europe', 'UAE'] as const
export const providerTypes = [
  'Banks',
  'Development finance institutions',
  'Private investors',
  'International funds',
] as const

export const sectors = [
  'Agriculture',
  'Manufacturing',
  'Energy',
  'Real estate and construction',
  'Financial services',
  'Technology',
  'Healthcare',
  'Education',
  'Transport and logistics',
  'Trade and retail',
  'Hospitality',
  'Other',
] as const

export const organizationTypes = [
  'Business',
  'Financial institution',
  'Project sponsor',
] as const

export const processProviders = [
  {
    number: '01',
    title: 'Share your criteria',
    text: 'Tell us your lending or investment criteria and the types of opportunities you want to see in Ghana.',
  },
  {
    number: '02',
    title: 'We screen',
    text: 'We assess each opportunity against your criteria.',
  },
  {
    number: '03',
    title: 'We introduce',
    text: 'We present suitable opportunities to the relevant decision-maker on your team.',
  },
  {
    number: '04',
    title: 'Follow through',
    text: 'We coordinate information and follow-up as both sides work towards a decision.',
  },
] as const

export const pageContent = {
  home: {
    eyebrow: 'Capital facilitation and investor introductions',
    heading: 'Connecting Ghanaian businesses with the right capital',
    intro: 'We identify suitable lenders and investors and put each opportunity in front of the right decision-makers.',
    whoHeading: 'Who we are',
    whoText: 'G10 Capital Partners helps established businesses, financial institutions and project sponsors in Ghana access capital. We identify suitable lenders and investors and put each opportunity in front of the right decision-makers.',
    servicesHeading: 'How we work with you',
    networkHeading: 'Our capital network',
    networkText: 'Banks, development finance institutions, private investors and international funds.',
    processHeading: 'How an introduction works',
    ctaHeading: "Let's talk",
  },
  businesses: {
    eyebrow: 'For businesses seeking capital',
    heading: 'Put your opportunity in front of the right decision-makers',
    intro: 'G10 Capital Partners helps established businesses, financial institutions and project sponsors in Ghana access capital.',
    helpHeading: 'How we help',
    shareHeading: 'What to share with us',
    prepareHeading: 'What we help you prepare',
    ctaHeading: 'Ready to talk?',
    ctaText: 'Share how much you seek, how you plan to use it and your target timeline.',
  },
  providers: {
    eyebrow: 'For capital providers',
    heading: 'Screened Ghanaian opportunities, matched to your criteria',
    intro: 'We use your lending or investment criteria to screen Ghanaian opportunities before introducing them to your team.',
    workHeading: 'Who we work with',
    networkHeading: 'Our capital network',
    sourcingHeading: 'How deal sourcing works',
    ctaHeading: "Let's talk",
    ctaText: 'Share your lending or investment criteria and the types of opportunities you want to see in Ghana.',
  },
  how: {
    heading: 'How an introduction works',
    intro: 'Five steps from first conversation to a funding decision.',
  },
  about: {
    heading: 'About G10 Capital Partners',
    intro: 'G10 Capital Partners helps established businesses, financial institutions and project sponsors in Ghana access capital. We identify suitable lenders and investors and put each opportunity in front of the right decision-makers.',
    accraHeading: 'Based in Accra, Ghana',
    accraText: '[Short paragraph about the firm\'s background. To be supplied by G10.]',
    teamHeading: 'Our team',
    detailsHeading: 'Company details',
    companyName: '[Registered company name]',
    registration: '[Company registration number]',
    dpc: '[DPC registration number]',
  },
  contact: {
    heading: "Let's talk",
    intro: 'Tell us whether you are seeking capital or looking for opportunities in Ghana.',
  },
  thankYou: {
    heading: 'Thank you. We have received your enquiry.',
    text: 'A member of our team will review your enquiry and contact you within [2 business days].',
    note: 'Please keep this reference for any follow-up.',
  },
} as const

export const legalContent = {
  privacy: {
    title: 'Privacy Notice',
    sections: [
      'Who we are',
      'What we collect',
      'How we use it',
      'Who we share it with',
      'International transfers',
      'How long we keep it',
      'Your rights',
      'Contact us',
    ],
  },
  terms: {
    title: 'Terms of Use',
    sections: [
      'About this website',
      'No offer or advice',
      'Introductions only',
      'Limitation of liability',
      'Governing law',
    ],
  },
  cookies: {
    title: 'Cookie Notice',
    sections: ['What cookies are', 'Cookies we use', 'Managing cookies'],
  },
} as const
