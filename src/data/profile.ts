/**
 * Your personal details. Start here.
 *
 * Leave a contact field as '' until you have it: the site then shows a short
 * reminder in its place instead of a broken link, and the build prints a warning.
 */
export const profile = {
  name: 'Muhammad Aldi Surya Putra',
  role: 'Backend Software Engineer',
  specialty: 'Golang Developer',
  country: 'Indonesia',

  email: 'aldysp33@gmail.com',
  github: 'https://github.com/aldysp34',
  linkedin: 'https://www.linkedin.com/in/aldysp34/',

  headline: 'Engineering scalable backend systems built for performance and reliability.',
  intro:
    'I’m Muhammad Aldi Surya Putra, a backend engineer who works mainly in Go. I build APIs, microservices and integrations for all kinds of products, from the database to deployment.',

  /** Shown by search engines and link previews. Aim for under 160 characters. */
  description:
    'Backend software engineer in Jakarta, Indonesia. I build APIs, microservices and integrations, mainly in Go. Open to international remote roles.',

  about: [
    'I have more than three years of backend development experience, and Go is the language I specialize in. I’ve built backend services for banking, e-commerce, ordering and education products.',
    'My work covers REST and gRPC APIs, payment and third-party integrations, message queues, caching, databases, monitoring and deployment.',
    'I’m most interested in distributed systems, scalable architecture and backend performance.',
  ],

  facts: [
    { label: 'Based in', value: 'Jakarta, Indonesia' },
    { label: 'Experience', value: '3+ years in backend development' },
    { label: 'Focus', value: 'Backend services, APIs, integrations and performance' },
    { label: 'Languages', value: 'Indonesian (native), English (limited working proficiency)' },
    { label: 'Availability', value: 'Open to international remote opportunities' },
  ],
}

/** Used for the build warning only. */
export const missingDetails = [
  !profile.name && 'name',
  !profile.email && 'email',
  !profile.github && 'github',
  !profile.linkedin && 'linkedin',
].filter((field) => field !== false)