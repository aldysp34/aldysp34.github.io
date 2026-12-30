import type { Project, ProjectStatus } from '../data/projects'
import { Gallery } from './Gallery'
import { ProfileLink } from './ProfileLink'
import { Tag, TagList } from './Tag'

const statusStyles: Record<ProjectStatus, string> = {
  Planned: 'border border-muted',
  'In progress': 'border border-accent bg-accent/40',
  Completed: 'bg-accent',
}

export function ProjectCard({ project }: { project: Project }) {
  const { name, context, description, technologies, status, link, images } = project

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-line transition-colors hover:border-muted">
      {images && (
        <Gallery
          images={images}
          className="card-gallery border-b border-line"
          imageClassName="aspect-[16/10] w-full object-cover object-top"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-x-4 text-sm text-muted">
          <p>{context}</p>
          {status && (
            <p className="flex items-center gap-2">
              <span aria-hidden="true" className={`size-2 rounded-full ${statusStyles[status]}`} />
              <span className="sr-only">Status: </span>
              {status}
            </p>
          )}
        </div>
        <h4 className="mt-3 text-xl font-semibold tracking-tight text-balance">{name}</h4>
        <p className="mt-2 mb-6 text-muted">{description}</p>
        <div className="mt-auto">
          <TagList label={`Technologies used in ${name}`}>
            {technologies.map((technology) => (
              <Tag key={technology}>{technology}</Tag>
            ))}
          </TagList>
          {link && (
            <p className="mt-6 text-sm">
              <ProfileLink label={link.label} hiddenText={`: ${name}`} url={link.url} />
            </p>
          )}
        </div>
      </div>
    </article>
  )
}
