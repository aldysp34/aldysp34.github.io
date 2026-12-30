import { experience } from '../data/experience'
import { Section } from './Section'

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol>
        {experience.map((job) => {
          const isCurrent = job.end === 'Present'
          return (
            <li
              key={`${job.company}-${job.start}`}
              className="relative border-l border-line pb-12 pl-7 last:border-transparent last:pb-0"
            >
              <span
                aria-hidden="true"
                className={`absolute top-2 -left-[5.5px] size-2.5 rounded-full border border-accent ${isCurrent ? 'bg-accent' : 'bg-ground'}`}
              />
              <div className="sm:flex sm:items-baseline sm:justify-between sm:gap-6">
                <h3 className="text-lg font-semibold">{job.company}</h3>
                <p className="text-sm text-muted">
                  {job.start} – {job.end}
                </p>
              </div>
              <p className="text-accent">{job.title}</p>
              {job.note && <p className="mt-1 text-sm text-muted">{job.note}</p>}
              {job.work.map(({ title, items }) => (
                <div key={title ?? job.company} className={title ? 'mt-6' : 'mt-3'}>
                  {title && <h4 className="font-medium">{title}</h4>}
                  <ul className="mt-2 max-w-[70ch] list-disc space-y-1.5 pl-5 text-muted marker:text-line">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
