import { education } from '../data/education'
import { Section } from './Section'

export function Education() {
  const { degree, institution, years, gpa, thesis, activities } = education

  return (
    <Section id="education" title="Education">
      <h3 className="text-lg font-semibold">{degree}</h3>
      <p>
        {institution}, {years}
      </p>
      <ul className="mt-3 max-w-[65ch] space-y-1.5 text-muted">
        <li>GPA: {gpa}</li>
        <li>Thesis: {thesis}</li>
        <li>{activities}</li>
      </ul>
    </Section>
  )
}
