import brimoApp from '../assets/brimo-app.webp'
import qlolaDashboard from '../assets/qlola-dashboard.webp'
import qlolaDevices from '../assets/qlola-devices.webp'
import setokoMerchant from '../assets/setoko-merchant.webp'

interface ProductImage {
  src: string
  width: number
  height: number
  alt: string
}

export interface Product {
  name: string
  owner: string
  description: string
  contribution: string
  technologies: string[]
  url: string
  image: ProductImage
}

export const heroImage: ProductImage = {
  src: qlolaDashboard,
  width: 1240,
  height: 698,
  alt: 'Qlola dashboard on a laptop, showing total balance, money in and out, and shortcuts for transfers, payroll and tax',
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
      'I lead backend development on the Mass Transfer module, which handles RTGS, Clearing, BI-FAST and SWIFT transactions.',
    technologies: ['Go', 'PostgreSQL', 'gRPC', 'Redis', 'RabbitMQ'],
    url: 'https://bri.co.id/qlola',
    image: {
      src: qlolaDevices,
      width: 750,
      height: 460,
      alt: 'Qlola on a phone, showing recent transactions, next to its login page on a tablet',
    },
  },
  {
    name: 'BRImo',
    owner: 'BRI',
    description: 'BRI’s mobile banking app for transfers, bill payments and purchases.',
    contribution:
      'I optimized and refactored bill payment and purchase features, including electricity, water, BPJS and e-Samsat payments.',
    technologies: ['Go'],
    url: 'https://bri.co.id/brimo',
    image: {
      src: brimoApp,
      width: 396,
      height: 550,
      alt: 'Hand holding a phone that shows the BRImo home screen',
    },
  },
  {
    name: 'Setoko',
    owner: 'Setoko',
    description:
      'A platform for merchants to run an online store, manage products and follow orders in one place.',
    contribution:
      'As a freelance developer, I built the company website, the server and the mobile app’s backend, including notifications, custom domains, coupons and payments.',
    technologies: ['Go', 'DigitalOcean', 'Google Cloud'],
    url: 'https://web.setoko.co',
    image: {
      src: setokoMerchant,
      width: 692,
      height: 510,
      alt: 'Setoko logo and the heading “Kelola Toko dengan Mudah” (manage your store with ease), from the merchant login page',
    },
  },
]
