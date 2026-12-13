---
name: infographic
description: Build or restyle a Dark Cloud guide page (src/data/pages/<id>.astro) as an infographic with Lucide icons, stat tiles, cards, tables and redrawn diagrams. Use when the user asks to "make this page an infographic", "visualize", "restyle with icons", add a new guide page, or invokes /infographic <page or family>. Drafts the requested page itself first; also covers families of sibling pages.
---

# Infographic pages (Dark Cloud)

Builds an infographic page of AdrenalineSL & Azaroth's guide. Every original page is already converted, so the work now is restyling a page or adding one. Adapted from the persona-4-golden-guide skill, with these Dark Cloud choices:

- Pages are **Astro components**: `src/data/pages/<id>.astro` (body only), named by the manifest's `file` field.
- The kit is a set of **small components** in `src/components/ig/` (e.g. `Section`, `Sub`, `StatTile`, `Card`, `Chip`, `Callout`, `DataTable`, `Term`, `Tree`), all styled in one file, `src/styles/infographic.css`. Icons are `@lucide/astro` components used directly (no SVG sprite sheet).
- **No monospace.** ASCII art from the original is redrawn: section banners ("03. W A L K T H R O U G H") and dashed sub-headers become headings, boxed stat blocks become tables or tiles, flowcharts become real tree diagrams (HTML/CSS or inline SVG).

## Fixed rules (never bend)
- **Content contract:** every fact, number, item, weapon, enemy, place, name, condition and direction on the page survives. Wording may be shortened into labels, chips and cells; prose may become tables or cards; order may change if it reads better. The authors' jokes and asides that carry no information may be dropped. Never invent or drop information. Keep the AdrenalineSL & Azaroth credit wherever the page shows it.
- Project rules from CLAUDE.md apply: Astro + Tailwind + Lucide, base-aware links (`${baseUrl}/guide/<id>`), ask before new features beyond this skill, keep `src/data/manifest.json` consistent, nothing listed as out of scope.
- Look decisions live in `DESIGN.md`. Do not copy design elements from other game projects (the P4G yellow/halftone look included); build on this site's tokens.
- Game terms in running text (items, weapons, enemies, places, characters) are wrapped in `<Term>`, one style for all. Only real game names; not generic words, stats or numbers.

## Workflow per page or family (do the steps in order)
There is **no separate foundation or kit draft**: every draft is of a real page the user asked for. The shared look comes out of the first approved page draft and is carried to later pages.

1. **Read** the page's current `.astro` file (or the source material for a new page), its manifest entry, `DESIGN.md`, `tailwind.config.mjs`, `src/styles/global.css` and the page template `src/pages/guide/[id].astro`, plus `src/styles/infographic.css` and `src/components/ig/` once they exist. Look at one sibling page.
2. **Target.** Draft the page the user named; do not widen it to other pages or ask them to confirm a family first. If they named a family, take its representative page (families go by content shape, not sidebar group: walkthrough chapters, village rebuilding pages, the weapon-stat pages, weapon flowcharts, bestiary pages, tips/FAQ). Any unclear point about this page (what to emphasise, stat vs. list, how to redraw a diagram): ask, one question at a time.
3. **Classify the content**: key facts/stats, comparisons (tables), sequences (floors, chapters, steps), upgrade paths (trees), lists (items, chests, enemies), warnings/tips, dialogue. Pick a kit piece for each.
4. **Draft the page** on a Claude Design canvas (Design artifact flow, intent `design`): the whole page with its real content and nothing from other pages, on the site's tokens (indigo ink panels, lavender-silver text, moon-gold ornaments, violet glows, Cinzel / Almendra SC / Jost) and, once `DESIGN.md` has an `**Infographic kit:**` entry, that entry's CSS values (do not restyle headings or chrome). Files under `scratch/design/<id>/`. Show it and **wait for explicit approval**; revise until approved. Do not touch real pages before approval. On approval, add the shared decisions this draft settled (headings, panels, chips, callouts, tables, `<Term>`, ToC, …) to the `**Infographic kit:**` entry in `DESIGN.md` (the first time, it replaces the "planned" line). One draft per family: siblings are built in the approved look without new drafts, adding only the blocks each one needs.
5. **Build** after approval:
   - Write `src/data/pages/<id>.astro` (body only: the page banner with title and section label, crumb bar and pager stay in `[id].astro`; put a one-line page intro in the manifest's `lead`, not in the body). Set the manifest `file` to `<id>.astro`.
   - Use the kit first. If the content needs a shape the kit lacks, add a component to `src/components/ig/` when it would serve other pages, otherwise a small page-specific block styled as `ig-<page>-*` at the end of `infographic.css`.
   - **On-page ToC:** if the built page has 4 or more section headings, add the ToC automatically (mention it in the report). Each `<Section>` needs an `icon` (a name in `src/components/ig/headingIcons.ts`; add a Lucide icon there if none fits, unique among the page's headings and the same picture as its ToC entry). Each section heading gets an id `toc-<kebab-heading-text>`; list them in page order in the page's `toc` array in `manifest.json` (`{"id": ..., "title": <heading text>}`). The ToC component is drafted and built with the first page that needs one.
   - Make sure the resume-reading scroll position (`pos`) and back-to-top still work.
6. **Verify**
   - `cmd /c npm run build` passes (PowerShell; in Git Bash run `npm run build`). Run it in the background if it may exceed 2 min.
   - `preview_start` with `astro-dev`, open `/dark-cloud-guide/guide/<id>`, check desktop and 375px, console errors, and that no monospace font is left on the page.
   - **Content check:** compare the page's previous version (`git show HEAD:src/data/pages/<id>.astro`), or the source material for a new page, with the built page's visible text. For the original wording, see `raw-sources/dark_cloud_guide_raw.txt`. List every fact, number and name that is missing and fix it, or report it to the user. Dropped jokes/asides are fine; dropped information is not.
   - Redrawn diagrams: check every node and connection of the original ASCII diagram is in the new one.
   - If a ToC was added, check it shows and every entry jumps to its heading.
   - **Check the real page, not just the draft.** Drafts don't load the site's global styles: reset `padding`/`margin`/`list-style` on native lists and tables inside the kit, and re-check the built page against the draft.
   - **Measure alignment, do not eyeball it.** For tree connectors, spines and badges, compare positions with `getBoundingClientRect` via `javascript_tool` and zoom in.
   - **Full-scale screenshots only count as a visual check**: one at desktop width and one at 375px, scrolled to each new block.
   - **Always `preview_stop` the dev server before ending the turn.**
7. **Commit** on `main`, one commit per family: `feat: infographic layout for <page or family>`, with the session's Co-Authored-By trailer.

## Design guidance
Lead with what the player needs at a glance (key items, floors, bosses, stats). Icons carry meaning, not decoration. Tiles for single values, grids for sequences, chips for lists, trees for upgrade paths, tables only when comparing columns. Respect the tokens in `tailwind.config.mjs` / `global.css`; no new fonts, no monospace. Desktop is the primary target; phones must still read well at 375px.
