/**
2
 * Your personal details. Start here.
3
 *
4
 * Leave a contact field as '' until you have it: the site then shows a short
5
 * reminder in its place instead of a broken link, and the build prints a warning.
6
 */
7
export const profile = {
8
  name: 'Muhammad Aldi Surya Putra',
9
  role: 'Backend Software Engineer',
10
  specialty: 'Golang Developer',
11
  country: 'Indonesia',
12

13
  email: 'aldysp33@gmail.com',
14


  github: 'https://github.com/aldysp34',
15
  linkedin: 'https://www.linkedin.com/in/aldysp34/',
16

17
  headline: 'Engineering scalable backend systems built for performance and reliability.',
18
  intro:
19
    'I’m Muhammad Aldi Surya Putra, a backend engineer who works mainly in Go. I build APIs, microservices and integrations for all kinds of products, from the database to deployment.',
20

21
  /** Shown by search engines and link previews. Aim for under 160 characters. */
22
  description:
23
    'Backend software engineer in Jakarta, Indonesia. I build APIs, microservices and integrations, mainly in Go. Open to international remote roles.',
24

25
  about: [
26
    'I have more than three years of backend development experience, and Go is the language I specialize in. I’ve built backend services for banking, e-commerce, ordering and education products.',
27
    'My work covers REST and gRPC APIs, payment and third-party integrations, message queues, caching, databases, monitoring and deployment.',
28
    'I’m most interested in distributed systems, scalable architecture and backend performance.',
29
  ],
30

31
  facts: [
32
    { label: 'Based in', value: 'Jakarta, Indonesia' },
33
    { label: 'Experience', value: '3+ years in backend development' },
34
    { label: 'Focus', value: 'Backend services, APIs, integrations and performance' },
35
    { label: 'Languages', value: 'Indonesian (native), English (limited working proficiency)' },
36
    { label: 'Availability', value: 'Open to international remote opportunities' },
37
  ],
38
}
39

40
/** Used for the build warning only. */
41
export const missingDetails = [
42
  !profile.name && 'name',
43
  !profile.email && 'email',
44
  !profile.github && 'github',
45
  !profile.linkedin && 'linkedin',
46
].filter((field) => field !== false)
47
