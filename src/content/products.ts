import { Product } from '@/types'

export const products: Product[] = [
  {
    slug: 'eduintel',
    name: 'EduIntel',
    tagline: 'Academic intelligence for schools',
    description:
      'An academic intelligence platform transforming school performance data into clearer, actionable insights for educators and administrators.',
    category: 'Education Technology',
    status: 'in-development',
    coverImage: undefined, // TODO: Owner to supply product visual
    externalUrl: undefined,
    featured: true,
  },
  {
    slug: 'kensa-sms',
    name: 'Kensa SMS',
    tagline: 'School management built for how schools actually work',
    description:
      'A school management platform designed around the operational realities of private basic schools in Ghana.',
    category: 'Education Technology',
    status: 'live',
    coverImage: '/images/projects/kensa-sms.webp',
    externalUrl: 'https://kensa-sms.vercel.app/login',
    featured: true,
  },
  {
    slug: 'ecclesia-cms',
    name: 'The Ecclesia CMS',
    tagline: 'Every name known. No one forgotten.',
    description:
      'A church management system with a secure staff sign-in and a dashboard for managing the church community.',
    category: 'Church Technology',
    status: 'live',
    coverImage: '/images/projects/ecclesia-cms.webp',
    externalUrl: 'https://apexkensa.tech',
    featured: false, // listed on /products; keeps the home preview a 2x2 grid
  },
  {
    slug: 'ghdata-market',
    name: 'GHData Market',
    tagline: 'Buy and sell mobile data and digital services',
    description:
      'A digital marketplace for mobile data and digital services with integrated payments, supplier connections and agent-based distribution.',
    category: 'Commerce & Payments',
    status: 'live',
    coverImage: '/images/projects/ghdata-market.webp',
    externalUrl: 'https://ghdata-market.vercel.app/login',
    featured: true,
  },
  {
    slug: 'reddy-hms',
    name: 'Reddy HMS',
    tagline: 'Hospital operations in one system',
    description:
      'A healthcare management platform covering patient management, billing, pharmacy, laboratory and insurance claims processes.',
    category: 'Healthcare Technology',
    status: 'live',
    coverImage: undefined, // TODO: Owner to supply product visual
    externalUrl: undefined, // TODO: Owner to supply live URL when ready to link publicly
    featured: true,
  },
]

export const getFeaturedProducts = () => products.filter((p) => p.featured)
