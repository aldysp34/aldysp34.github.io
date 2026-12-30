import type { Job } from '../data/experience'
import { Gallery } from './Gallery'
import { MonthRange } from './MonthRange'

interface ExperienceItemProps {
  job: Job
  isOpen: boolean
  onToggle: (isOpen: boolean) => void
}

/** Uses the browser's own <details>, so it opens and closes without JavaScript too. */
export function ExperienceItem({ job, isOpen, onToggle }: ExperienceItemProps) {
  const isCurrent = job.end === 'Present'

  return (
    <li className="relative border-l border-line pb-8 pl-7 last:border-transparent last:pb-0">
      <span
        aria-hidden="true"
        className={`absolute top-2 -left-[5.5px] size-2.5 rounded-full border border-accent transition-colors ${isOpen || isCurrent ? 'bg-accent' : 'bg-ground'}`}
      />
      <details
        open={isOpen}
        onToggle={(event) => onToggle(event.currentTarget.open)}
        className="animated-details group"
      >
        <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-md hover:text-accent [&::-webkit-details-marker]:hidden">
          <div className="flex-1 sm:flex sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-6">
            <div>
              <h3 className="text-lg font-semibold transition-colors">{job.company}</h3>
              <p className="text-accent">{job.title}</p>
            </div>
            <p className="text-sm text-muted">
              <MonthRange start={job.start} end={job.end} />
            </p>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            className="mt-1.5 size-5 shrink-0 fill-none stroke-muted stroke-2 transition-transform duration-300 group-open:rotate-180"
          >
            <path d="m5 8 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </summary>

        {job.note && <p className="mt-2 text-sm text-muted">{job.note}</p>}
        {job.work.map(({ title, items, images }) => (
          <div key={title ?? job.company} className={title ? 'mt-6' : 'mt-3'}>
            {title && <h4 className="font-medium">{title}</h4>}
            <ul className="mt-2 max-w-[70ch] list-disc space-y-1.5 pl-5 text-muted marker:text-line">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {images && (
              <Gallery
                images={images}
                className="mt-4 flex flex-wrap gap-3"
                imageClassName="h-44 w-auto rounded-lg"
              />
            )}
          </div>
        ))}
      </details>
    </li>
  )
}
