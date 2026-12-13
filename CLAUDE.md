# Dark Cloud Chronicle — Project Notes

Re-presents the unofficial _Dark Cloud_ (PS2) strategy guide by AdrenalineSL & Azaroth (v2.0, 14 Aug 2002, via GameFAQs) as a static Astro site on GitHub Pages (`https://ronwindy.github.io/dark-cloud-guide`). The guide is split into 47 pages; pages are being converted one family at a time from the original fixed-width ASCII text into infographic pages (see the `infographic` skill).

## Structure
- `raw-sources/dark_cloud_guide_raw.txt` — the untouched original FAQ, kept for reference only. `raw-sources/art/` — the original, unoptimised logo, favicon and background images. Both are gitignored.
- `src/data/pages/<id>.astro` — a converted infographic page (body only), built from the kit in `src/components/ig/` and styled in `src/styles/infographic.css`. Workflow and rules: `.claude/skills/infographic/SKILL.md`.
- `src/data/pages/<id>.txt` — **the content** of pages not yet converted. Created once from the original by a throwaway splitter; from then on these files are hand-edited freely (no extract/verify pipeline, nothing regenerates them). Only the dashed sub-header that repeated each page's title was dropped; the boxed section banners ("01. C O N T R O L S & G A M E P L A Y" etc.) stay at the top of the first page of each section.
- `src/data/manifest.json` — page order, titles, sidebar groups. Edit by hand when adding, moving or renaming pages. Each page is `{ id, title, group, file }` (`file` is `<id>.txt` or `<id>.astro`), plus an optional `lead` (`{ text, icon }`, the intro line in the page banner; icons are registered in `[id].astro`) and an optional `toc` array of `{ id, title, icon }` (icon names are registered in `src/components/ig/Toc.astro`) for converted pages with 4+ sections. Sidebar groups are consecutive runs of the same `group` name.
- `src/lib/guideData.ts` — reads the manifest and page files; `renderText` HTML-escapes the text and hides leading/trailing blank lines.
- `src/pages/index.astro` (hero and a page list per sidebar group; group emblems and descriptions are at the top of the file), `src/pages/guide/[id].astro` (every page, built to `guide/<id>.html`), `src/layouts/BaseLayout.astro`, `src/components/{Navigation,SidebarNav,SidebarEntry,MobileNavDrawer}.astro`, `src/styles/global.css`, `tailwind.config.mjs`.
- `project.config.json` — site URL, base path, titles and descriptions. `astro.config.mjs` reads it. Look and feel: `DESIGN.md`.
- `public/` — `logo.png`, `background.jpg` (+ `background-mobile.jpg`), `favicon-32.png`, `favicon-512.png`, `apple-touch-icon.png`; all optimised copies of `raw-sources/art/`.

## Features
Night-only theme (deep indigo/violet ink, lavender-silver headings, moon-gold ornaments; see `DESIGN.md`) with the night-village background and Dark Cloud logo; collapsible sidebar and mobile drawer; prev/next links; per-page "Mark as read", sidebar checkmarks and "Continue reading" on the home page (Walkthrough group only, see `isTracked` in `guideData.ts`; localStorage only; keys `dark-cloud-sidebar-state`, `dark-cloud-progress-v1` = `{done, last, pos:{id: 0..1 scroll fraction}}`, `dark-cloud-recent-v1` = recent page ids, sessionStorage `dark-cloud-sidebar-cat-<n>`); "Continue reading" links end in `#resume`, which restores `pos` once and is then cleared; quick page search palette (`SearchPalette.astro`, `search.css`: Ctrl/Cmd+K or `/`, titles and groups only; open buttons in sidebar, mobile header, drawer and floating beside `.float-menu`); back-to-top button (`BaseLayout.astro`).

## Small screens (primary use is desktop browsers; phones are secondary, with no specific device or orientation to design for)
- Below 1024px the ASCII `<pre>` font is computed (`clamp` in `global.css`) so the longest source line (77 cols) fits without sideways scroll.
- The mobile header auto-hides on scroll down (`html[data-header-hidden]`, script in `BaseLayout.astro`); a floating menu button (`.float-menu`, in `MobileNavDrawer.astro`) opens the drawer meanwhile.
- `viewport-fit=cover` + `env(safe-area-inset-*)` padding, `min-h-dvh`, `text-size-adjust: 100%`; 44px tap targets on coarse pointers.
- Small/touch screens drop the fixed background (a static, smaller `background-mobile.jpg` fades out behind the top of the page).

## Rules
- Stack: Astro + Tailwind + Lucide (same as `radiant-historia-guide`). Monospace is used only for unconverted ASCII pages; converted pages have none.
- Unconverted (`.txt`) pages render as `<pre class="guide-text font-source-art">`; keep that so ASCII maps stay aligned. Converted pages redraw all ASCII art as HTML/SVG.
- Links between pages are base-aware (`${baseUrl}/guide/<id>`, base from `project.config.json`); keep that for GitHub Pages.
- Build: `cmd /c npm run build` (output `dist/`). One-off scripts go in `scratch/` (gitignored).
- Git: commit directly on `main`; no feature branches needed. Pushing still needs a request, since it deploys.
- Deploy: push to `main`; `.github/workflows/deploy.yml` builds and publishes to GitHub Pages.
- Ask before adding new components or features beyond the list above.
- Out of scope: map/progress trackers, per-chapter cards, highlight or reader layers, light mode, crawling, backends.
