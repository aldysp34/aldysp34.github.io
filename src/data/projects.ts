export type ProjectStatus = 'Planned' | 'In progress' | 'Completed'

export interface Project {
  name: string
  /** Who it was for or what kind of project it was, and when. */
  context: string
  description: string
  technologies: string[]
  status?: ProjectStatus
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
        technologies: ['Go', 'gRPC', 'PostgreSQL'],
      },
      {
        name: 'MoPesanApp',
        context: 'Chrombit Digital Lab, 2024',
        status: 'Completed',
        description:
          'An ordering app. I built order management from placement and payment to delivery, push notifications for status updates, and a Redis cache.',
        technologies: ['Go', 'Redis', 'Docker', 'Nginx'],
      },
    ],
  },
  {
    title: 'Independent and academic projects',
    projects: [
      {
        name: 'Exam System with Object Detection Proctoring',
        context: 'Bachelor’s thesis, 2023',
        status: 'Completed',
        description:
          'An online exam system that uses object detection to help reduce cheating. The exam system runs on Laravel, with a separate Flask API for detection.',
        technologies: ['Laravel', 'Python', 'Flask', 'OpenCV', 'MySQL', 'Docker'],
        link: {
          label: 'View detection API on GitHub',
          url: 'https://github.com/aldysp34/exam-system-proctoring-api',
        },
      },
      {
        name: 'School Admissions Website',
        context: '2024',
        description:
          'A school website with online student registration. Staff can verify applications, record fee payments, export student data and publish news.',
        technologies: ['PHP', 'Laravel', 'Livewire', 'Tailwind CSS'],
        link: { label: 'View on GitHub', url: 'https://github.com/aldysp34/pasundan-ppdb' },
      },
      {
        name: 'Inventory Management API',
        context: '2024',
        description:
          'A REST API for tracking incoming and outgoing stock, suppliers and brands. Users request items, and admins approve requests and download reports.',
        technologies: ['Go', 'Gin', 'GORM', 'PostgreSQL', 'JWT'],
      },
      {
        name: 'Online Learning API',
        context: '2023',
        description:
          'A REST API for classes, lessons, quizzes and learning files, with user registration and login.',
        technologies: ['Go', 'Echo', 'MySQL', 'JWT'],
      },
    ],
  },
]
