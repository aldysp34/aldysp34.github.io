import { qitaImages, qlolaImages, setokoImages, type Picture } from './images'

export interface WorkGroup {
  /** Optional heading, useful when one job covers several products. */
  title?: string
  items: string[]
  images?: Picture[]
}

export interface Job {
  company: string
  title: string
  start: string
  end: string
  /** Optional extra line, such as the employer behind a client placement. */
  note?: string
  work: WorkGroup[]
}

/** Newest first. Keep employer-confidential details out of this file. */
export const experience: Job[] = [
  {
    company: 'Bank Rakyat Indonesia (BRI)',
    title: 'Backend Developer (Golang)',
    start: 'July 2024',
    end: 'Present',
    note: 'Through Satkomindo Mediyasa (July 2024 – July 2025) and Indocyber Global Teknologi (July 2025 – Present)',
    work: [
      {
        title: 'Qlola Cash Management',
        images: qlolaImages,
        items: [
          'Contribute to backend development, focusing on the Mass Transfer module for RTGS, Clearing (Kliring), BI-FAST and SWIFT transactions, in Go and .NET.',
          'Built batch creation of roles and users from TXT and XLSX uploads, which automates admin work and speeds up onboarding.',
          'Implemented validation for transaction uploads to meet regulatory requirements and catch data anomalies in high-volume processing.',
        ],
      },
      {
        title: 'Cash management for international branches (UKLN)',
        items: [
          'Contributed to backend development of the platform used by BRI’s overseas branches.',
          'Built Account Statement as a gRPC service, with real-time balance inquiries, transaction history and PDF statements.',
          'Built the Mass Transfer and RTIMOR modules in Go.',
        ],
      },
      {
        title: 'Qita by BRI mobile banking',
        images: qitaImages,
        items: [
          'Optimized and refactored bill payment and purchase features in Go for a large, high-volume user base.',
          'Improved inquiry, validation and payment confirmation with third-party billers for PDAM (water), PLN (electricity), BPJS (social insurance) and e-Samsat (vehicle tax).',
          'Refined error handling, timeouts, retries and idempotency controls to reduce duplicate or failed payments.',
        ],
      },
      {
        title: 'Performance, monitoring and quality',
        items: [
          'Replaced legacy logging with Elasticsearch and Kibana, making key services easier to trace and monitor.',
          'Optimized database access by moving from an ORM to raw SQL, and sped up batch PDF generation with goroutines.',
          'Built services with Go, .NET, PostgreSQL, gRPC, Redis and RabbitMQ, working with the core banking and penetration testing teams on performance, reliability and security.',
          'Meet SonarQube quality gates with at least 80% test coverage on new code, using coverage reports to target business logic, error handling and edge cases.',
        ],
      },
    ],
  },
  {
    company: 'Setoko',
    title: 'Freelance Backend Developer (Golang)',
    start: 'January 2025',
    end: 'July 2025',
    work: [
      {
        images: setokoImages,
        items: [
          'Built the company website, the server and the backend for the mobile app.',
          'Developed an automated notification system for scheduling and managing messages across business events.',
          'Led the move of the application and database from Google Cloud Platform to DigitalOcean, including DNS configuration, while keeping services running.',
          'Implemented custom domain mapping, so users can run their store on their own domain.',
          'Maintained and optimized the WordPress pages, including DNS masking and performance tuning.',
          'Developed multi-account mobile login, so account owners can create and manage sub-users.',
          'Built a coupon and reward system based on total transaction value, and integrated a secure payment gateway.',
        ],
      },
    ],
  },
  {
    company: 'Chrombit Digital Lab',
    title: 'Backend Developer (Golang)',
    start: 'February 2024',
    end: 'July 2024',
    work: [
      {
        items: [
          'Built core features of MoPesanApp: order management from placement and payment to delivery, and push notifications for real-time status updates.',
          'Improved responsiveness and throughput with Go concurrency, including ways to prevent and recover from deadlocks.',
          'Developed a Redis cache that significantly reduced load times for dynamic content.',
          'Refactored the codebase to clean architecture, so team members could work on parts independently.',
          'Updated database schemas for new features while keeping data integrity and backward compatibility.',
          'Containerized Go applications with Docker and configured Nginx as a reverse proxy.',
          'Protected servers against brute-force attacks with IP-based access restrictions and intrusion prevention.',
        ],
      },
    ],
  },
  {
    company: 'Sea Labs Indonesia (Shopee)',
    title: 'Backend Software Engineer Trainee (Golang)',
    start: 'October 2023',
    end: 'February 2024',
    work: [
      {
        items: [
          'Built a foundation in object-oriented programming, design patterns and clean architecture.',
          'Applied Go concurrency with goroutines and channel patterns to improve application performance.',
          'Implemented error handling and graceful shutdown, and resolved race conditions.',
          'Designed and developed RESTful APIs with consistent use of HTTP status codes.',
          'Gained hands-on experience with gRPC for communication between distributed services.',
        ],
      },
    ],
  },
  {
    company: 'Siji Solusi Digital',
    title: 'Junior Software Engineer (PHP, Laravel)',
    start: 'August 2022',
    end: 'December 2022',
    work: [
      {
        items: [
          'Designed and implemented database structures (ERD) for new applications.',
          'Built full-stack applications from scratch with Laravel 9, covering both web design and application logic.',
          'Led development from start to finish, including mockups and wireframes.',
          'Built responsive, interactive pages with HTML, CSS and JavaScript.',
        ],
      },
    ],
  },
  {
    company: 'Telkomsel',
    title: 'Network Automation and Analytics Intern (PHP)',
    start: 'January 2022',
    end: 'July 2022',
    work: [
      {
        items: [
          'Developed and oversaw RESTful APIs for network topology visualization and VLAN/IP service management.',
          'Designed and maintained database schemas for large datasets.',
        ],
      },
    ],
  },
  {
    company: 'Kampus Merdeka x Dicoding',
    title: 'Machine Learning and Front-End Web Learner',
    start: 'August 2021',
    end: 'January 2022',
    work: [
      {
        items: [
          'Completed a learning path in machine learning and front-end web development.',
          'Built a supervised learning model for a recommendation system, including data preprocessing.',
          'Designed and built web pages to display the output of machine learning models.',
        ],
      },
    ],
  },
]
