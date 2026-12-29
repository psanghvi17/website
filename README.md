# thepranay.com

Personal site of Pranay Sanghvi. Next.js 14 (static export), TypeScript and Tailwind CSS, hosted on GitHub Pages.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # type-checks and writes the static site to out/
```

## Where things are

| Path | What it is |
| --- | --- |
| `lib/profile.ts` | Jobs, projects, education, patent and contact links. Edit facts here first. |
| `app/page.tsx` | Home page, including the project cards |
| `components/journey.tsx` | The stops on the career road |
| `components/teaching-journey.tsx` | The stops on the teaching road, shown at `/teaching` |
| `components/road.tsx` | The scrolling path both of those use: a road with a rickshaw, or a chalk line with a teacher |
| `components/illustrations.tsx` | All the drawings, including the rickshaw |
| `components/high-five.tsx` | The high-five button |
| `app/resume/page.tsx` | One-page resume, with print styles |
| `app/teach/page.tsx` | Anonymous student feedback form, see [TEACH_FEEDBACK.md](./TEACH_FEEDBACK.md) |
| `app/teach/submit/page.tsx` | Assignment upload page. PDFs, plus notebooks for subjects with `notebooks: true` in `lib/profile.ts` |
| `google-apps-script/assignments.gs` | Saves those files to Google Drive. Runs in Google Apps Script, with setup steps at the top. |
| `app/globals.css` | Colours for light and dark mode |
| `public/my-story`, `public/new-design` | Redirects from old page addresses |

## Updating the resume PDF

`/resume` links to `public/pranay-sanghvi-resume.pdf`, which is printed from the page itself. After changing the resume, regenerate it with the dev server running:

```bash
npm run resume:pdf
```

This uses Google Chrome. Set `CHROME` to its path if it isn't in `/Applications`.

## Deploying

Pushing to `main` builds and deploys through GitHub Actions. See [DEPLOYMENT.md](./DEPLOYMENT.md).
