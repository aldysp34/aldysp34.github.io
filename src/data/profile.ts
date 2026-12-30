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

  headline: 'Building Reliable Backend Systems at Scale.',
  intro:
    'I’m Muhammad Aldi Surya Putra, a backend engineer who works mainly in Go. I build and maintain the services and REST APIs behind enterprise digital banking.',

  /** Shown by search engines and link previews. Aim for under 160 characters. */
  description:
    'Backend software engineer in Jakarta, Indonesia, specializing in Go, REST APIs and digital banking systems. Open to international remote roles.',

  about: [
    'I have more than three years of backend development experience, and Go is the language I specialize in. I currently work on digital banking at BRI: the Qlola Cash Management platform for businesses and the Qita by BRI mobile banking app.',
    'I’ve worked with payment and transaction systems across RTGS, Clearing, BI-FAST and SWIFT, building and maintaining the backend services and REST APIs around them.',
    'I’m most interested in distributed systems, scalable architecture and backend performance.',
  ],

  facts: [
    { label: 'Based in', value: 'Jakarta, Indonesia' },
    { label: 'Experience', value: '3+ years in backend development' },
    { label: 'Focus', value: 'Backend engineering, API development, digital banking' },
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
