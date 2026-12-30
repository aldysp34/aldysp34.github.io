import { projectCounts, techName } from '../data/portfolio'
import { skillGroups } from '../data/skills'
import { Section } from './Section'
import { Tag, TagList } from './Tag'

interface SkillsProps {
  selected: string | null
  onSelect: (technology: string | null) => void
}

export function Skills({ selected, onSelect }: SkillsProps) {
  const count = selected ? projectCounts.get(selected) : undefined

  return (
    <Section id="skills" title="Technical skills">
      <p aria-live="polite" className="js-only mb-8 min-h-14 max-w-[65ch] text-lg sm:min-h-7">
        {selected && count ? (
          <>
            {count === 1 ? '1 project uses' : `${count} projects use`} {selected}.{' '}
            <a
              href="#projects"
              className="border-b border-accent text-accent transition-colors hover:text-ink"
            >
              {count === 1 ? 'See it' : 'See them'}
            </a>
          </>
        ) : (
          'Select a blue skill to see the projects that use it.'
        )}
      </p>
      <div className="divide-y divide-line">
        {skillGroups.map(({ name, skills }) => (
          <div
            key={name}
            className="grid gap-3 py-5 first:pt-0 last:pb-0 sm:grid-cols-[13rem_1fr] sm:items-center"
          >
            <h3 className="font-medium">{name}</h3>
            <TagList label={name}>
              {skills.map((skill) => {
                const technology = techName(skill)
                if (!projectCounts.has(technology)) return <Tag key={skill}>{skill}</Tag>

                const isSelected = technology === selected
                return (
                  <li key={skill}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onSelect(isSelected ? null : technology)}
                      className="chip"
                    >
                      {skill}
                    </button>
                  </li>
                )
              })}
            </TagList>
          </div>
        ))}
      </div>
    </Section>
  )
}
