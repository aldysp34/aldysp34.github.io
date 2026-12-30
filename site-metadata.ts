import type { HtmlTagDescriptor, Plugin } from 'vite'
import { missingDetails, profile } from './src/data/profile.ts'

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({
  tag: 'meta',
  attrs,
  injectTo: 'head',
})

/** Writes the title and SEO tags into index.html from src/data/profile.ts. */
export function siteMetadata(siteUrl = ''): Plugin {
  const url = siteUrl ? `${siteUrl.replace(/\/+$/, '')}/` : ''
  const title = `${profile.name}, ${profile.role} (${profile.specialty})`
  const { description } = profile

  return {
    name: 'site-metadata',

    buildStart() {
      if (missingDetails.length === 0) return
      const message = `Still to fill in, in src/data/profile.ts: ${missingDetails.join(', ')}`
      // GitHub Actions shows lines in this format on the run's summary page.
      if (process.env.GITHUB_ACTIONS) console.log(`::warning::${message}`)
      else this.warn(message)
    },

    transformIndexHtml() {
      const person = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profile.name,
        jobTitle: profile.role,
        address: { '@type': 'PostalAddress', addressCountry: profile.country },
        ...(url && { url }),
        sameAs: [profile.github, profile.linkedin].filter(Boolean),
      }

      const tags: HtmlTagDescriptor[] = [
        { tag: 'title', children: escapeHtml(title), injectTo: 'head' },
        meta({ name: 'description', content: description }),
        meta({ name: 'author', content: profile.name }),
        meta({ property: 'og:type', content: 'website' }),
        meta({ property: 'og:title', content: title }),
        meta({ property: 'og:description', content: description }),
        meta({ name: 'twitter:card', content: 'summary_large_image' }),
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(person).replace(/</g, '\\u003c'),
          injectTo: 'head',
        },
      ]

      // These must be absolute, so they need the public address of the site.
      if (url) {
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' },
          meta({ property: 'og:url', content: url }),
          meta({ property: 'og:image', content: `${url}og-image.png` }),
          meta({ property: 'og:image:width', content: '1200' }),
          meta({ property: 'og:image:height', content: '630' }),
          meta({ property: 'og:image:alt', content: profile.headline }),
        )
      }
      return tags
    },
  }
}
