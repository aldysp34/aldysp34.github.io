import { education } from '../data/education'
import { Section } from './Section'

export function Education() {
  const { degree, institution, years, gpa } = education

  return (
    <Section id="education" title="Education">
      <h3 className="text-lg font-semibold">{degree}</h3>
      <p>
        {institution}, {years}
      </p>
      <p className="mt-1 text-muted">GPA: {gpa}</p>
    </Section>
  )
}
