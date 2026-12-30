import { profile } from '../data/profile'
import { ButtonLink } from './ButtonLink'
import { CopyButton } from './CopyButton'
import { ProfileLink } from './ProfileLink'
import { Section } from './Section'

/** "https://www.github.com/name/" becomes "github.com/name". */
const shortUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export function Contact() {
  const { email, linkedin, github } = profile
  const mailto = email && `mailto:${email}`

  const channels = [
    { label: 'Email', url: mailto, text: email },
    { label: 'LinkedIn', url: linkedin, text: shortUrl(linkedin) },
    { label: 'GitHub', url: github, text: shortUrl(github) },
  ]

  return (
    <Section id="contact" title="Contact">
      <p className="max-w-2xl text-3xl leading-tight font-semibold tracking-tight text-balance md:text-4xl">
        Hiring for a backend role, or have a system to talk through? Get in touch.
      </p>
      {mailto && (
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={mailto}>Send an email</ButtonLink>
          <CopyButton text={email} label="Copy email address" />
        </div>
      )}
      <address className="not-italic">
        <dl className="mt-10 grid gap-6 sm:grid-cols-3">
          {channels.map(({ label, url, text }) => (
            <div key={label} className="min-w-0">
              <dt className="mb-1 text-sm text-muted">{label}</dt>
              <dd>
                <ProfileLink label={label} url={url} text={text} />
              </dd>
            </div>
          ))}
        </dl>
      </address>
    </Section>
  )
}
