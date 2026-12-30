import { products } from '../data/products'
import { projectGroups } from '../data/projects'
import { FeaturedProduct } from './FeaturedProduct'
import { ProjectCard } from './ProjectCard'

/** Full width rather than the two-column Section, so the cards have room. */
export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line">
      <div className="shell py-16 md:py-24">
        <h2 id="projects-title" className="text-2xl font-semibold tracking-tight">
          Featured projects
        </h2>
        <div className="mt-10 grid gap-5">
          {products.map((product) => (
            <FeaturedProduct key={product.name} product={product} />
          ))}
        </div>

        {projectGroups.map(({ title, projects }) => (
          <div key={title} className="mt-16">
            <h3 className="text-lg font-medium">{title}</h3>
            <ul
              className={`mt-6 grid gap-5 md:grid-cols-2 ${projects.length % 3 === 0 ? 'lg:grid-cols-3' : ''}`}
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
    </section>
  )
}
