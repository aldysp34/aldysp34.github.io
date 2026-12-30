/**
 * Runs after both Vite builds. Puts the rendered page into dist/index.html, so
 * search engines and browsers without JavaScript get the full content.
 * Stops the build if any section is missing.
 */
import { readFile, rm, writeFile } from 'node:fs/promises'

const page = new URL('../dist/index.html', import.meta.url)
const serverBuild = new URL('../.prerender/', import.meta.url)
const placeholder = '<div id="root"></div>'

const { render } = await import(new URL('entry-server.js', serverBuild))
const template = await readFile(page, 'utf8')
if (!template.includes(placeholder)) throw new Error(`Expected ${placeholder} in dist/index.html`)

const html = template.replace(placeholder, () => `<div id="root">${render()}</div>`)

const required = ['about', 'skills', 'experience', 'projects', 'education', 'contact']
const missing = required.filter((id) => !html.includes(`<section id="${id}"`))
if (!/<h1[ >]/.test(html)) missing.push('h1')
if (!/<title>[^<]+<\/title>/.test(html)) missing.push('title')
if (!/<meta name="description" content="[^"]+/.test(html)) missing.push('description')
if (missing.length) throw new Error(`Prerendered page is missing: ${missing.join(', ')}`)

await writeFile(page, html)
await rm(serverBuild, { recursive: true })

const words = html.replace(/<(script|style)[\s\S]*?<\/\1>|<[^>]+>/g, ' ').match(/\S+/g).length
console.log(`✓ prerendered dist/index.html (${words} words of content)`)
