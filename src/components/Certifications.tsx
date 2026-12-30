import { certifications, courses } from '../data/certifications'
import { ProfileLink } from './ProfileLink'
import { Section } from './Section'

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications">
      <ul className="divide-y divide-line">
        {certifications.map(({ name, issuer, date, url }) => (
          <li
            key={name}
            className="py-5 first:pt-0 sm:flex sm:items-baseline sm:justify-between sm:gap-8"
          >
            <div>
              <h3 className="font-medium">{name}</h3>
              <p className="text-sm text-muted">
                {issuer}, {date}
              </p>
            </div>
            {url && (
              <p className="mt-3 shrink-0 text-sm sm:mt-0">
                <ProfileLink label="View certificate" hiddenText={`: ${name}`} url={url} />
              </p>
            )}
          </li>
        ))}
      </ul>
      <h3 className="mt-8 font-medium">
        Courses completed with {courses.issuer}, {courses.years}
      </h3>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-line sm:columns-2 sm:gap-8">
        {courses.names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </Section>
  )
}
