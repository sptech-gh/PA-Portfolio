// Site-wide configuration — real owner data (see PORTFOLIO_DATA_SUPPLEMENT.md).
// Search for [PLACEHOLDER and TODO: to find remaining owner-supplied gaps.

export const OWNER_FULL_NAME = 'Prosper Ami'

export const OWNER_INITIALS = 'PA'

export const CONTACT_EMAIL = 'p.ami@apexkensa.tech'

// Displayed number (local format) and the international digits-only form wa.me requires
// (Ghana +233, leading 0 dropped).
export const WHATSAPP_DISPLAY = '053 060 3959'
export const WHATSAPP_NUMBER = '233530603959'

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

// Fixed conversation starters. Visitors pick one instead of typing into a form,
// so there is no public input endpoint for bots to abuse.
export const WHATSAPP_TOPICS = [
  {
    id: 'project',
    label: 'Start a software project',
    hint: 'Web apps, platforms or custom systems',
    message: "Hello Prosper, I'd like to discuss a software project with you.",
  },
  {
    id: 'management-system',
    label: 'School, hospital or church system',
    hint: 'Kensa SMS, Reddy HMS or Ecclesia CMS',
    message: "Hello Prosper, I'm interested in one of your management systems (school, hospital or church).",
  },
  {
    id: 'website',
    label: 'Business website',
    hint: 'A professional web presence',
    message: "Hello Prosper, I'd like a website built for my business.",
  },
  {
    id: 'ai-data',
    label: 'Data & AI solutions',
    hint: 'Analytics, ML and generative AI',
    message: "Hello Prosper, I'd like to explore a data or AI solution with you.",
  },
  {
    id: 'collaboration',
    label: 'Collaboration or opportunity',
    hint: 'Partnerships, roles or speaking',
    message: "Hello Prosper, I'd like to talk about a collaboration or opportunity.",
  },
  {
    id: 'hello',
    label: 'Just say hello',
    hint: 'A quick introduction',
    message: 'Hello Prosper, I found your portfolio and wanted to say hi.',
  },
] as const

export const OWNER_LOCATION = 'Kumasi, Ashanti Region, Ghana'

export const OWNER_COMPANY = 'Apexkensa'

export const socialLinks = {
  github: {
    label: 'GitHub',
    url: 'https://github.com/sptech-gh',
  },
  linkedin: {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/prosper-ami-469037a4',
  },
}

export const NAV_ITEMS = [
  { label: 'Work', href: '/work' },
  { label: 'Services', href: '/services' },
  { label: 'Products', href: '/products' },
  { label: 'About', href: '/about' },
] as const
