export interface SkillGroup {
  name: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  { name: 'Languages', skills: ['Go (Golang)', 'PHP', 'C#', 'JavaScript', 'Python'] },
  { name: 'Backend', skills: ['REST API', 'gRPC', 'Microservices', 'WebSocket', 'JWT'] },
  { name: 'Frameworks', skills: ['Gin', 'Echo', 'GORM', '.NET', 'Laravel', 'Flask'] },
  { name: 'Database', skills: ['PostgreSQL', 'MySQL', 'Redis'] },
  { name: 'Messaging', skills: ['RabbitMQ', 'Apache Kafka'] },
  { name: 'Search and monitoring', skills: ['Elasticsearch', 'Kibana'] },
  {
    name: 'Infrastructure',
    skills: ['Docker', 'Kubernetes', 'OpenShift', 'Nginx', 'Google Cloud', 'DigitalOcean'],
  },
  { name: 'Tools', skills: ['Git', 'GitHub', 'Linux', 'CI/CD'] },
  { name: 'Also used', skills: ['React', 'Next.js', 'Tailwind CSS', 'TensorFlow', 'OpenCV'] },
]
