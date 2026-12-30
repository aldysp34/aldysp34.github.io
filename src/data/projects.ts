import { examImages, schoolImages, type Picture } from './images'

export type ProjectStatus = 'Planned' | 'In progress' | 'Completed'

export interface Project {
  name: string
  /** Who it was for or what kind of project it was, and when. */
  context: string
  description: string
  technologies: string[]
  status?: ProjectStatus
  images?: Picture[]
  /** Optional link, such as a public repository or the product's website. */
  link?: { label: string; url: string }
}

export interface ProjectGroup {
  title: string
  projects: Project[]
}

export const projectGroups: ProjectGroup[] = [
  {
    title: 'More client work',
    projects: [
      {
        name: 'Cash Management for International Branches',
        context: 'BRI',
        description:
          'A cash management platform for BRI’s branches outside Indonesia. I led backend development, including Mass Transfer and a gRPC account statement service with PDF export.',
        technologies: ['Go', '.NET', 'gRPC', 'PostgreSQL'],
      },
      {
        name: 'MoPesanApp',
        context: 'Chrombit Digital Lab, 2024',
        status: 'Completed',
        description:
          'An ordering app. I built order management from placement and payment to delivery, push notifications for status updates, and a Redis cache.',
        technologies: ['Go', 'GORM', 'PostgreSQL', 'Redis', 'Docker', 'Nginx', 'Next.js'],
      },
      {
        name: 'Tracer Study, Poltekkes Kemenkes',
        context: 'Chrombit Digital Lab, 2024',
        status: 'Completed',
        description:
          'A tracer study system for a health polytechnic. Tracer studies follow up with graduates about what they do after finishing their studies.',
        technologies: ['Go', 'GORM', 'Apache'],
      },
    ],
  },
  {
    title: 'Independent and academic projects',
    projects: [
      {
        name: 'Exam System with Object Detection Proctoring',
        images: examImages,
        context: 'Bachelor’s thesis, 2023',
        status: 'Completed',
        description:
          'An online exam system that uses object detection to help teachers reduce cheating. It combines a Laravel app, a CNN model and a Flask API, deployed on Google App Engine and Cloud Run.',
        technologies: ['Laravel', 'Flask', 'TensorFlow', 'OpenCV', 'MySQL', 'Docker', 'Google Cloud'],
        link: {
          label: 'View detection API on GitHub',
          url: 'https://github.com/aldysp34/exam-system-proctoring-api',
        },
      },
      {
        name: 'School Admissions Website',
        images: schoolImages,
        context: '2024',
        description:
          'A school website with online student registration. Staff can verify applications, record fee payments, export student data and publish news.',
        technologies: ['PHP', 'Laravel', 'Livewire', 'Tailwind CSS'],
        link: { label: 'View on GitHub', url: 'https://github.com/aldysp34/pasundan-ppdb' },
      },
      {
        name: 'Educode',
        context: 'University project, 2023',
        status: 'Completed',
        description:
          'Interactive web-based learning media with classes, lessons and quizzes. It has a React front end and a Go API, deployed on DigitalOcean.',
        technologies: ['Go', 'Echo', 'React', 'MySQL', 'DigitalOcean'],
      },
      {
        name: 'Inventory Management API',
        context: '2024',
        description:
          'A REST API for tracking incoming and outgoing stock, suppliers and brands. Users request items, and admins approve requests and download reports.',
        technologies: ['Go', 'Gin', 'GORM', 'PostgreSQL', 'JWT'],
      },
      {
        name: 'SMM Forecasting',
        context: 'University project, 2022 – 2023',
        status: 'Completed',
        description: 'A web-based sales platform for a medical company.',
        technologies: ['PHP', 'Laravel'],
      },
      {
        name: 'Cellulose Standardization Information System (SISIS)',
        context: 'University project, 2022',
        status: 'Completed',
        description:
          'An information system that stores cellulose certification data for every registered product.',
        technologies: ['Go', 'Gin', 'GORM'],
      },
    ],
  },
  {
    title: 'Training, internship and early work',
    projects: [
      {
        name: 'Docdotid',
        context: 'Sea Labs (Shopee) training, 2023 – 2024',
        status: 'Completed',
        description: 'A team project built during the Sea Labs trainee program.',
        technologies: ['Go', 'Gin', 'PostgreSQL', 'WebSocket', 'JWT', 'Nginx'],
      },
      {
        name: 'Funding Application',
        context: 'Siji Solusi Digital, 2022',
        status: 'Completed',
        description:
          'A financial management system for members who organize sports activities within a government institution.',
        technologies: ['PHP', 'Laravel'],
      },
      {
        name: 'Network Automation Tools',
        context: 'Telkomsel internship, 2022',
        status: 'Completed',
        description:
          'Two web-based tools built with a team: one draws network topology automatically, and the other automates static route and VLAN configuration.',
        technologies: ['PHP', 'CodeIgniter', 'MySQL'],
      },
    ],
  },
]
