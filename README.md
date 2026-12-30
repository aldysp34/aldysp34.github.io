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

### Change the look

- Colors and font: the `@theme` block at the top of `src/index.css`
- Icon: `public/favicon.svg`
- Link-preview image: `public/og-image.png` (1200 × 630)
- Product text and images: `src/data/products.ts` and `src/assets/`

### About the product images

The Qlola and BRImo images were captured from BRI's public pages, https://bri.co.id/qlola and https://bri.co.id/brimo, and belong to BRI. The Setoko image is its public login page, https://web.setoko.co. Check with the owners that you may use them before you publish. To use others, replace the files in `src/assets/` and update the sizes in `src/data/products.ts`.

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
│   └── main.tsx                   Entry point
├── index.html
├── site-metadata.ts               Writes SEO and Open Graph tags at build time
├── tsconfig.json
└── vite.config.ts                 Base path and plugins
```
