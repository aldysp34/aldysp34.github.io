# Developer portfolio

A static, single-page portfolio for a backend software engineer. Built with React, Vite, TypeScript and Tailwind CSS, and deployed for free on GitHub Pages.

## Run it locally

You need Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts a local server that updates as you edit |
| `npm run build` | Checks types and writes the finished site to `dist/` |
| `npm run preview` | Serves `dist/` so you can check the finished site |
| `npm run typecheck` | Checks types only |

## Change the content

All content lives in `src/data/`. You don't need to touch the components.

1. **`profile.ts`**: name, contact links, introduction and About text. Use full URLs, starting with `https://`. If a contact field is empty, the site shows "not added yet" in its place and the build prints a warning listing what is missing.
2. **`experience.ts`**: jobs, newest first.
3. **`education.ts`**, **`certifications.ts`** and **`skills.ts`**: education, certificates and technology tags.
4. **`products.ts`**: commercial products, with their images.
5. **`projects.ts`**: all other projects, in titled groups.

The page title, description and link-preview tags are generated from `profile.ts`.

### Add a project

Add an entry to a group in `src/data/projects.ts`:

```ts
{
  name: 'My project',
  context: 'Personal project, 2026',
  description: 'One or two sentences on what it does.',
  technologies: ['Go', 'PostgreSQL'],
  status: 'In progress', // optional: 'Planned', 'In progress' or 'Completed'
  link: { label: 'View on GitHub', url: 'https://github.com/aldysp34/my-project' }, // optional
},
```

### Interactive parts

- **Skills and project filters**: a skill becomes clickable when its name matches a technology on a project card, such as `Redis`.
- **Pictures**: listed in `src/data/images.ts`, and used by products, projects and jobs through their `images` field. Clicking one enlarges it. For sharp results, use files at least 1,200 pixels wide (700 for phone screenshots).

### Change the look

- Colors and font: the `@theme` block at the top of `src/index.css`
- Icon: `public/favicon.svg`
- Link-preview image: `public/og-image.png` (1200 × 630)
- Pictures: `src/data/images.ts` and `src/assets/`

### About the product images

The Qlola and Qita images come from BRI's App Store pages and belong to BRI. The Setoko image is its public login page, https://web.setoko.co. The exam and school pictures are screenshots of your own projects, taken with demo data. Check with the owners that you may use them before you publish. To use others, replace the files in `src/assets/` and update the sizes in `src/data/images.ts`.

## Deploy to GitHub Pages

1. Create an empty repository on GitHub. On a free account it must be **public**.
   - Named `your-username.github.io`, the site appears at `https://your-username.github.io/`.
   - With any other name, it appears at `https://your-username.github.io/<repository>/`.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**. Do this before the first push, or the first deployment fails.
3. Push the code:

   ```bash
   git init -b main
   git add .
   git commit -m "Add portfolio"
   git remote add origin https://github.com/your-username/<repository>.git
   git push -u origin main
   ```

4. Follow the run in the **Actions** tab. The site's address appears there when it finishes.

Every later push to `main` deploys again. If the first run failed because of step 2, change the setting and choose **Re-run all jobs**.

### How prerendering works

`npm run build` builds the site, renders the whole page to HTML once, and saves it in `dist/index.html`. GitHub Pages serves that file as it is, so search engines and browsers without JavaScript get the full content. When JavaScript loads, React attaches to the same HTML and adds the interactive parts. The build stops with an error if a section is missing from the HTML.

Components must therefore not read `window`, `document` or the current date while rendering. Use them inside effects or event handlers.

### How the base path works

GitHub Pages serves most sites from a sub-path. The workflow (`.github/workflows/deploy.yml`) asks GitHub for the site's address and passes it to the build, so renaming the repository or adding a custom domain needs no code change, only a new deployment. Navigation uses `#section` links, so no server-side routing is involved.

To test a sub-path locally on macOS or Linux:

```bash
BASE_PATH=/my-repo npm run build
BASE_PATH=/my-repo npm run preview
```

## Project structure

```
.
├── .github/workflows/deploy.yml   Builds and deploys on push to main
├── public/                        Favicon and link-preview image
├── src/
│   ├── components/                One file per section, plus shared pieces
│   ├── assets/                    Product images
│   ├── data/                      All site content
│   ├── App.tsx                    Order of the sections
│   ├── index.css                  Theme and global styles
│   ├── entry-server.tsx           Renders the page at build time
│   └── main.tsx                   Entry point in the browser
├── scripts/prerender.mjs          Writes the page content into dist/index.html
├── index.html
├── site-metadata.ts               Writes SEO and Open Graph tags at build time
├── tsconfig.json
└── vite.config.ts                 Base path and plugins
```
