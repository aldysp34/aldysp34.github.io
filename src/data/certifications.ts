export interface Certification {
  name: string
  issuer: string
  date: string
  /** Public page that proves the certificate, if there is one. */
  url?: string
}

const googleBadges =
  'https://www.cloudskillsboost.google/public_profiles/f4e69890-e549-4578-bbca-2d7e92603602/badges'

/** Newest first. */
export const certifications: Certification[] = [
  {
    name: 'Google Cloud Computing Foundations: Infrastructure in Google Cloud',
    issuer: 'Google Cloud Skills Boost',
    date: 'January 2023',
    url: `${googleBadges}/3105016`,
  },
  {
    name: 'Google Cloud Computing Foundations: Cloud Computing Fundamentals',
    issuer: 'Google Cloud Skills Boost',
    date: 'January 2023',
    url: `${googleBadges}/3103370`,
  },
  {
    name: 'Internship Certificate of Completion',
    issuer: 'Telkomsel',
    date: 'July 2022',
  },
]

/** Completed courses whose certificates have since expired. */
export const courses = {
  issuer: 'Dicoding Indonesia',
  years: '2021 – 2022',
  names: [
    'Front-End Web Development Fundamentals',
    'Front-End Web for Beginners',
    'Web Programming Basics',
    'Applied Machine Learning',
    'Machine Learning Development',
    'Machine Learning Mastery Evaluation',
    'Starting a Career as a Software Developer',
  ],
}
