---
name: infographic
description: Convert a Dark Cloud guide page (src/data/pages/<id>.txt, ASCII in a <pre>) into an infographic Astro page with Lucide icons, stat tiles, cards, tables and redrawn diagrams. Use when the user asks to "make this page an infographic", "visualize", "convert", "restyle with icons", or invokes /infographic <page or family>. Also covers the one-time foundation draft and families of sibling pages.
---

# Infographic conversion (Dark Cloud)

Turns a plain-text page of AdrenalineSL & Azaroth's guide into an infographic page. Adapted from the persona-4-golden-guide skill, with these Dark Cloud choices:

- Converted pages are **Astro components**: `src/data/pages/<id>.astro` (body only). Unconverted pages stay `<id>.txt` and keep rendering in the `<pre>`. The manifest's `file` field says which (`"ch1.astro"` vs `"ch1.txt"`).
- The kit is a set of **small components** in `src/components/ig/` (e.g. `Section`, `Sub`, `StatTile`, `Card`, `Chip`, `Callout`, `DataTable`, `Term`, `Tree`), all styled in one file, `src/styles/infographic.css`. Icons are `@lucide/astro` components used directly (no SVG sprite sheet).
- **No monospace on converted pages.** All ASCII art is redrawn: section banners ("03. W A L K T H R O U G H") and dashed sub-headers become headings, boxed stat blocks become tables or tiles, flowcharts become real tree diagrams (HTML/CSS or inline SVG).

## Fixed rules (never bend)
- **Content contract:** every fact, number, item, weapon, enemy, place, name, condition and direction on the page survives. Wording may be shortened into labels, chips and cells; prose may become tables or cards; order may change if it reads better. The authors' jokes and asides that carry no information may be dropped. Never invent or drop information. Keep the AdrenalineSL & Azaroth credit wherever the page shows it.
- Project rules from CLAUDE.md apply: Astro + Tailwind + Lucide, base-aware links (`${baseUrl}/guide/<id>`), ask before new features beyond this skill, keep `src/data/manifest.json` consistent, nothing listed as out of scope.
- Look decisions live in `DESIGN.md`. Do not copy design elements from other game projects (the P4G yellow/halftone look included); build on this site's tokens.
- Game terms in running text (items, weapons, enemies, places, characters) are wrapped in `<Term>`, one style for all. Only real game names; not generic words, stats or numbers.

## Step 0: the foundation (once, before any page)
Check `DESIGN.md` for a `**Infographic kit:**` entry (the "Infographic pages (planned)" line does not count). If there is none, the foundation has not been approved yet: do this before any page work.
1. Read `tailwind.config.mjs`, `src/styles/global.css`, `DESIGN.md` and the page template `src/pages/guide/[id].astro`.
2. Draft one Claude Design canvas (Design artifact flow, intent `design`) that sets the shared base for every converted page, using real content from 2–3 different pages (e.g. a walkthrough floor list, a weapon stat block, a bestiary entry): heading levels (section / sub-section / minor label such as "Floor B1"), panels, stat tiles, cards, chips, callouts (note / warning / tip), data tables, the `<Term>` style, a tree-diagram style, and the on-page ToC. Use the site's tokens: indigo ink panels, lavender-silver text, moon-gold ornaments, violet glows, Cinzel / Almendra SC / Jost. Write canvas files under `D:/GAMES/GameGuides/dark-cloud-guide/scratch/design/foundation/` (gitignored).
3. Show it and **wait for explicit approval**. Revise until approved.
4. Record the approved decisions in `DESIGN.md` as a `**Infographic kit:**` entry (replacing the "planned" line). The kit components and the loader change (step 5 below) are built together with the first converted page.

## Workflow per page or family (do the steps in order)
1. **Read** the page `.txt`, its manifest entry, `DESIGN.md` (Infographic kit), `src/styles/infographic.css` and the components in `src/components/ig/`. Look at one finished converted page, if any.
2. **Pick the family.** Families go by content shape, not sidebar group (e.g. walkthrough chapters, village rebuilding pages, the six weapon-stat pages, weapon flowcharts, bestiary pages, tips/FAQ). Propose the family (page ids) and its representative page, and confirm with AskUserQuestion. Any other unclear point (what to emphasise, stat vs. list, how to redraw a diagram): ask, one question at a time.
3. **Classify the content**: key facts/stats, comparisons (tables), sequences (floors, chapters, steps), upgrade paths (trees), lists (items, chests, enemies), warnings/tips, dialogue. Pick a kit piece for each.
4. **Draft the family** on a Claude Design canvas, using the representative page's real content and the approved foundation (copy its CSS values; do not restyle headings or chrome). Files under `scratch/design/<family>/`. Show it and **wait for explicit approval**; revise until approved. Do not touch real pages before approval. One draft per family: siblings are built in the approved look without new drafts, adding only the blocks each one needs.
5. **Build** after approval:
   - Write `src/data/pages/<id>.astro` (body only: the page title, crumb bar and pager stay in `[id].astro`). Set the manifest `file` to `<id>.astro` and delete `<id>.txt` (git history and `raw-sources/` keep the original).
   - **First conversion only:** teach `[id].astro` / `guideData.ts` to render `.astro` page files (e.g. `import.meta.glob('../../data/pages/*.astro', { eager: true })`, picked by the manifest's `file`), keeping the `<pre>` path for `.txt` pages; and build the kit components and `infographic.css` from the foundation.
   - Use the kit first. If the content needs a shape the kit lacks, add a component to `src/components/ig/` when it would serve other pages, otherwise a small page-specific block styled as `ig-<page>-*` at the end of `infographic.css`.
   - **On-page ToC:** if the built page has 4 or more section headings, add the ToC automatically (mention it in the report). Each section heading gets an id `toc-<kebab-heading-text>`; list them in page order in the page's `toc` array in `manifest.json` (`{"id": ..., "title": <heading text>}`). The ToC component (look from the foundation) is built with the first page that needs one.
   - Converted pages are not `<pre>`: make sure the resume-reading scroll position (`pos`) and back-to-top still work.
6. **Verify**
   - `cmd /c npm run build` passes (PowerShell; in Git Bash run `npm run build`). Run it in the background if it may exceed 2 min.
   - `preview_start` with `astro-dev`, open `/dark-cloud-guide/guide/<id>`, check desktop and 375px, console errors, and that no monospace font is left on the page.
   - **Content check:** compare the old text (`git show HEAD:src/data/pages/<id>.txt`) with the built page's visible text. List every fact, number and name that is missing and fix it, or report it to the user. Dropped jokes/asides are fine; dropped information is not.
   - Redrawn diagrams: check every node and connection of the original ASCII diagram is in the new one.
   - If a ToC was added, check it shows and every entry jumps to its heading.
   - **Check the real page, not just the draft.** Drafts don't load the site's global styles: reset `padding`/`margin`/`list-style` on native lists and tables inside the kit, and re-check the built page against the draft.
   - **Measure alignment, do not eyeball it.** For tree connectors, spines and badges, compare positions with `getBoundingClientRect` via `javascript_tool` and zoom in.
   - **Full-scale screenshots only count as a visual check**: one at desktop width and one at 375px, scrolled to each new block.
   - **Always `preview_stop` the dev server before ending the turn.**
7. **Commit** on `main`, one commit per family: `feat: infographic layout for <page or family>`, with the session's Co-Authored-By trailer.

## Design guidance
Lead with what the player needs at a glance (key items, floors, bosses, stats). Icons carry meaning, not decoration. Tiles for single values, grids for sequences, chips for lists, trees for upgrade paths, tables only when comparing columns. Respect the tokens in `tailwind.config.mjs` / `global.css`; no new fonts, no monospace. Desktop is the primary target; phones must still read well at 375px.
