export interface SkillGroup {
  name: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  { name: 'Languages', skills: ['Go (Golang)', 'PHP', 'C#', 'JavaScript', 'Python'] },
  { name: 'Backend', skills: ['REST API', 'gRPC', 'Microservices'] },
  { name: 'Database', skills: ['PostgreSQL', 'MySQL', 'Redis'] },
  { name: 'Messaging', skills: ['RabbitMQ'] },
  { name: 'Search and monitoring', skills: ['Elasticsearch', 'Kibana'] },
  { name: 'Infrastructure', skills: ['Docker', 'Kubernetes', 'OpenShift', 'Nginx'] },
  { name: 'Tools', skills: ['Git', 'GitHub', 'Linux', 'CI/CD'] },
]
