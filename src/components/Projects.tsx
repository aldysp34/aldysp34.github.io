import { commonTechnologies, projectCounts, totalProjects } from '../data/portfolio'
import { products } from '../data/products'
import { projectGroups } from '../data/projects'
import { FeaturedProduct } from './FeaturedProduct'
import { ProjectCard } from './ProjectCard'

interface ProjectsProps {
  selected: string | null
  onSelect: (technology: string | null) => void
}

/** Full width rather than the two-column Section, so the cards have room. */
export function Projects({ selected, onSelect }: ProjectsProps) {
  const matches = ({ technologies }: { technologies: string[] }) =>
    !selected || technologies.includes(selected)

  const visibleProducts = products.filter(matches)
  const visibleGroups = projectGroups
    .map((group) => ({ ...group, projects: group.projects.filter(matches) }))
    .filter(({ projects }) => projects.length > 0)

  // A skill picked in the Skills section may not be one of the common ones.
  const filters =
    selected && !commonTechnologies.includes(selected)
      ? [...commonTechnologies, selected]
      : commonTechnologies

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line">
      <div className="shell py-16 md:py-24">
        <h2 id="projects-title" className="text-2xl font-semibold tracking-tight">
          Featured projects
        </h2>

        <div
          role="group"
          aria-label="Filter projects by technology"
          className="js-only mt-6 flex flex-wrap gap-2"
        >
          <button
            type="button"
            aria-pressed={selected === null}
            onClick={() => onSelect(null)}
            className="chip"
          >
            All <span className="text-muted">{totalProjects}</span>
          </button>
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === selected}
              onClick={() => onSelect(name === selected ? null : name)}
              className="chip"
            >
              {name} <span className="text-muted">{projectCounts.get(name)}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">
          Showing {selected ? projectCounts.get(selected) : totalProjects} of {totalProjects}{' '}
          projects
        </p>

        {/* The key replays the short fade when the filter changes. */}
        <div key={selected} className="animate-appear">
          {visibleProducts.length > 0 && (
            <div className="mt-10 grid gap-5">
              {visibleProducts.map((product) => (
                <FeaturedProduct key={product.name} product={product} />
              ))}
            </div>
          )}

          {visibleGroups.map(({ title, projects }) => (
            <div key={title} className="mt-14">
              <h3 className="text-lg font-medium">{title}</h3>
              <ul
                className={`mt-6 grid gap-5 md:grid-cols-2 ${projects.some(({ images }) => images) ? '' : 'lg:grid-cols-3'}`}
              >
                {projects.map((project) => (
                  <li key={project.name}>
                    <ProjectCard project={project} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
