import { products } from './products'
import { projectGroups } from './projects'

/** "Go (Golang)" is written as "Go" on project cards. */
export const techName = (skill: string) => skill.replace(/ \(.+\)$/, '')

const allTechnologies = [
  ...products.map(({ technologies }) => technologies),
  ...projectGroups.flatMap(({ projects }) => projects.map(({ technologies }) => technologies)),
]

export const totalProjects = allTechnologies.length

/** How many projects use each technology. */
export const projectCounts = new Map<string, number>()
for (const name of allTechnologies.flat()) {
  projectCounts.set(name, (projectCounts.get(name) ?? 0) + 1)
}

/** Technologies used in several projects, most used first. */
export const commonTechnologies = [...projectCounts]
  .filter(([, count]) => count >= 3)
  .sort(([, a], [, b]) => b - a)
  .map(([name]) => name)
