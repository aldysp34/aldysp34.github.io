import { useState } from 'react'
import { experience } from '../data/experience'
import { ExperienceItem } from './ExperienceItem'
import { Section } from './Section'

const allJobs = experience.map(({ company }) => company)

export function Experience() {
  const [open, setOpen] = useState<string[]>(allJobs.slice(0, 1))
  const allOpen = open.length === allJobs.length

  const setJobOpen = (company: string, isOpen: boolean) =>
    setOpen((current) => {
      if (current.includes(company) === isOpen) return current
      return isOpen ? [...current, company] : current.filter((name) => name !== company)
    })

  return (
    <Section id="experience" title="Experience">
      <div className="js-only mb-6 flex justify-end">
        <button type="button" onClick={() => setOpen(allOpen ? [] : allJobs)} className="chip">
          {allOpen ? 'Close all jobs' : 'Open all jobs'}
        </button>
      </div>
      <ol>
        {experience.map((job) => (
          <ExperienceItem
            key={job.company}
            job={job}
            isOpen={open.includes(job.company)}
            onToggle={(isOpen) => setJobOpen(job.company, isOpen)}
          />
        ))}
      </ol>
    </Section>
  )
}
