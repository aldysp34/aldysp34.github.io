import { skillGroups } from '../data/skills'
import { Section } from './Section'
import { Tag, TagList } from './Tag'

export function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="divide-y divide-line">
        {skillGroups.map(({ name, skills }) => (
          <div
            key={name}
            className="grid gap-3 py-5 first:pt-0 last:pb-0 sm:grid-cols-[13rem_1fr] sm:items-center"
          >
            <h3 className="font-medium">{name}</h3>
            <TagList label={name}>
              {skills.map((skill) => (
                <Tag key={skill}>{skill}</Tag>
              ))}
            </TagList>
          </div>
        ))}
      </div>
    </Section>
  )
}
