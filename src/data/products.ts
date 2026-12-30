import { qitaImages, qlolaImages, setokoImages, type Picture } from './images'

export interface Product {
  name: string
  owner: string
  description: string
  contribution: string
  technologies: string[]
  url: string
  images: Picture[]
}

/**
 * Commercial products you worked on for an employer or client.
 * Only use public information and images you're allowed to publish.
 */
export const products: Product[] = [
  {
    name: 'Qlola Cash Management',
    owner: 'BRI',
    description:
      'BRI’s platform for businesses to see their balances and manage transfers, payroll and other payments in one place.',
    contribution:
      'I contribute to backend development on the Mass Transfer module, which handles RTGS, Clearing, BI-FAST and SWIFT transactions.',
    technologies: ['Go', '.NET', 'PostgreSQL', 'gRPC', 'Redis', 'RabbitMQ'],
    url: 'https://bri.co.id/qlola',
    images: qlolaImages,
  },
  {
    name: 'Qita by BRI',
    owner: 'BRI',
    description: 'BRI’s mobile banking app for transfers, bill payments and top-ups.',
    contribution:
      'I optimized and refactored bill payment and purchase features, including electricity, water, BPJS and e-Samsat payments.',
    technologies: ['Go'],
    url: 'https://apps.apple.com/id/app/qita-by-bri/id6747552980',
    images: qitaImages,
  },
  {
    name: 'Setoko',
    owner: 'Setoko',
    description:
      'A platform for merchants to run an online store, manage products and follow orders in one place.',
    contribution:
      'As a freelance developer, I built the company website, the server and the mobile app’s backend, including notifications, custom domains, coupons and payments.',
    technologies: ['Go', 'Nginx', 'DigitalOcean', 'Google Cloud', 'WordPress'],
    url: 'https://web.setoko.co',
    images: setokoImages,
  },
]
