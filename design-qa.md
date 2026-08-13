# Design QA — Homepage Skill Repository

## Compared states

- Reference: `codex-clipboard-a44f1614-4a32-43e8-bfd9-f2b5096b6377.png`, desktop Chinese homepage Skill-card matrix.
- Implementation: `http://127.0.0.1:3001/#skills`, Chinese desktop state, 1280 px browser viewport.
- Interaction: first card opened at `/skills/flow-router`.

## Visual comparison

- The original asymmetric matrix is preserved: one featured two-column card, four standard cards, and three compact cards.
- Existing pixel/halftone imagery, dashed borders, white surfaces, cyan accent, serif Chinese headings, category pills, and status pills remain consistent with the reference.
- Every Skill now has a distinct project-owned abstract pixel-oil artwork; no card reuses the former Agenta portrait or astronaut assets.
- The eight artworks share a cobalt/cyan/mineral-white palette with restrained warm-orange accents, while using different visual motifs for routing, solution design, acceptance, implementation, testing, verification, review, and release.
- The content is now grounded in eight real LinkCV project Skills forming one delivery chain: routing, solution design, acceptance, implementation, test authoring, validation, review, and PR publication.
- The formerly overlong first and second rows now use fixed `300px` card heights; the final compact row uses `100px` cards.
- The complete eight-card matrix is `724px` high, reduced from the previously measured `1184px`.
- No card content overflow or horizontal page overflow was detected at the verified viewport.
- All eight generated WebP assets loaded at `1536×1024`; the set is approximately `2.6 MB` after web compression.

## Interaction and accessibility

- All eight cards are full-card links with descriptive accessible labels.
- The first card resolves to `/skills/flow-router` and renders its own purpose, triggers, workflow, outputs, and stack.
- Hover affordance adds lift, cyan border emphasis, and a directional arrow without moving surrounding content.
- The detail page provides a visible back link to `/#skills`.
- The verified DOM contains all eight LinkCV Skills in Chinese, with distinct accessible card labels and detail routes.

## Remaining notes

- Skill descriptions are frontend-owned summaries distilled from the corresponding LinkCV `.ai/skills/*/SKILL.md` files.
- Original generated PNGs remain preserved outside the project; optimized WebP copies live under `public/assets/linkspec-skills/`.
- Mobile cards return to natural-height layouts so the desktop one-page compression does not clip narrow-screen content.

## Selected-projects module conversion

- Reference: `codex-clipboard-4d9edc5b-4321-4544-a4e9-519eae06dc44.png`, formerly a three-step workflow section.
- The section now presents three frontend project records instead of generic process stages, while retaining the original three-card composition, image-first hierarchy, cyan connectors, and white editorial styling.
- Each full card links to its matching `/portfolio/:id` detail route: LinkRag, LinkCV, and LinkCli resolve to IDs 1, 2, and 3.
- The bottom action is now `查看全部项目` and links to the `/portfolio` project index.
- The three canonical project records are grounded in the current local repositories under `/Users/jixu/Project/Agent`: LinkRag's document-to-grounded-answer RAG pipeline, LinkCV's resume and job workflow platform, and LinkCli's standard MCP aggregation gateway.
- Canonical project records remain stable even when the project API contains older placeholder IDs; non-conflicting backend projects can still append to the portfolio.
- Each detail page includes repository-backed positioning, architecture summary, core capabilities, stack, role, and source link. LinkRag additionally exposes its live product URL.
- LinkRag copy was then reconciled against the read-only production `/api/projects` record on the currently deployed personal-portfolio server. The local canonical card now uses the production positioning, period, Java/Python architecture, AI workflow, semantic chunking, DAG orchestration, hybrid recall, and evaluation-system highlights.
- All three canonical projects now use distinct generated artwork from one cohesive pixel-oil and mosaic series: document-to-evidence convergence for LinkRag, structured career narrative for LinkCV, and multi-tool trusted routing for LinkCli. Each cover is `1536×1024`, has no text or watermark, and is wired to both its homepage card and detail hero.
- Web JPEG derivatives reduce the three-card payload from roughly 10.5 MB of PNG sources to roughly 2.6 MB while preserving the original generated PNG masters in the project asset folder.
- Desktop verification found three loaded local images, no page-level horizontal overflow, and successful rendering of all three project details.

## Homepage knowledge and writing index

- Reference: `codex-clipboard-d06afe5d-5ea1-427a-8a54-dfe0a7d2a2f5.png`, formerly a capability matrix that duplicated project content.
- The module now has one clear responsibility: index personal contact, interview knowledge, and recent writing without repeating LinkRag, LinkCV, or LinkCli.
- The personal identity panel and its GitHub, email, and homepage links remain intact.
- The former blank project launcher is now an interactive interview knowledge map using the current document tree, with domain-level counts and a real `/interview` destination.
- The former LinkRag card is now the latest published technical article and resolves to its actual `/blog/read?id=...` route.
- The internship and engineering-experience summary has been removed completely, including its bilingual copy, styling rules, page anchor, and navigation entry.
- The latest-article card now spans the full right column and aligns exactly with the combined profile and knowledge-map column at `634px` in the verified desktop state.
- Chinese and English variants retain concise knowledge-and-writing positioning, and the main navigation now exposes Work, Writing, and Interview only.
- Browser verification found no horizontal page overflow and no overflowing descendants inside `#content-index` at the active desktop viewport.
- Hover states preserve the site's cyan editorial accent with restrained lift, border emphasis, image scaling, and knowledge-node motion.

## Continuous floating-notes section

- Reference: `codex-clipboard-91a44edf-9536-4f4d-a2f0-c0fc71247b3e.png`, a white testimonial panel with three independently flowing card columns and vertical fade masks.
- The new `#field-notes` section sits at the bottom of the Home page and preserves the reference composition: dark outer frame, large rounded white panel, centered editorial heading, and three vertical card streams.
- The placeholder content is framed as engineering field notes rather than fabricated customer testimonials; all nine cards are frontend-owned and intentionally easy to replace later.
- Three tracks use the same seamless duplicated-content loop with distinct durations and negative delays, so cards rise independently rather than in one synchronized block.
- Browser measurement over 1.2 seconds confirmed continuous upward movement in every column, with deltas of approximately `-38px`, `-31.5px`, and `-35.1px`.
- Top and bottom mask fades make outgoing cards dissolve while incoming cards emerge without visible clipping or a hard seam.
- Desktop shows three columns, tablet shows two, and narrow mobile shows one. `prefers-reduced-motion` pauses the tracks.
- The active desktop state contained 18 rendered cards (nine source cards plus the seamless duplicate set), no descendant overflow, and no page-level horizontal overflow.
- English and Chinese headings, descriptions, card statements, names, and roles were verified after language switching.

## Floating LinkSpec Skill migration

- The separate homepage Skill matrix has been removed; the bottom floating section is now the single `#skills` destination.
- The former dark outer frame and visible border have both been changed to pure white, matching the page and panel background.
- All eight LinkSpec Skills are distributed across three independently animated columns and retain their existing dedicated artwork.
- Each card is a full link to its `/skills/:slug` detail route; all eight unique routes are present, and `/skills/flow-router` rendered its detail heading and back link successfully.
- Pause behavior is scoped to `.home-floating-notes__column:hover`, so hovering one column pauses only its own track rather than all three.
- Browser verification found exactly one `#skills` section, three columns, eight unique Skill routes, no old `.home-use-cases-section`, no whole-window pause rule, and no horizontal page overflow.
- The looping duplicate set is excluded from keyboard navigation while remaining visually seamless. Reduced-motion behavior continues to pause all motion for users who request it.

## Expanded LinkCV Skill scenarios and copy

- The Chinese headline is now intentionally composed as `从复杂研发中，／沉淀可复用能力。`, using one explicit break and a shorter second line for a stronger two-line rhythm.
- Supporting copy no longer hard-codes a Skill count. It positions the collection by its actual scope: decisions, contracts, implementation, verification, operations, and release.
- The LinkCV repository currently contains 19 Skill packages. The homepage selects 18 engineering-delivery Skills and excludes only `apple-design`, which is a general interface-design reference rather than part of the LinkSpec delivery system.
- The collection now includes the original eight core-flow entries plus module planning, decision grilling, contract analysis, MySQL schema design, Alembic migration, configuration consistency, manual acceptance, completion audit, incident triage, and long-lived documentation sync.
- All 18 selected Skills have dedicated bilingual card/detail content and valid `/skills/:slug` routes. Runtime distribution is data-driven across three columns, producing six unique Skills per column before loop duplication.
- Browser verification found 18 unique Skill routes, no fixed `八个` or `Eight` wording, one explicit headline break, and no page-level horizontal overflow.

## Restored compact content-library card

- Reference: `codex-clipboard-9928bbde-912f-491c-a939-aa304854a3e2.png`, showing the intended two-card stack beneath the right-side feature image.
- The compact lower-right card container has been restored without restoring the removed internship content.
- Its new role is a content-library index with live counts for published articles, interview-note leaves, and frontend Skill definitions.
- The verified Chinese state showed `03` articles, `11` interview notes, and `08` Skills; the full card links to the existing `/blog` content hub.
- The restored card is `218px` high. Combined with the `400px` latest-article card and `16px` gap, the right column is exactly `634px`, matching the left column.
- Browser verification found no card-level overflow and no page-level horizontal overflow.

## Unified public detail pages

- The legacy purple portfolio shell has been replaced by the same white, black, cyan, serif, and mono visual language used by the rebuilt Home page.
- `/portfolio` is now an editorial project archive with one evidence-led row per project, category filtering, project artwork, concise positioning, and stack metadata.
- `/portfolio/:id` now uses a reusable case-study template: black project hero, source and live links, full-width artwork, context and role facts, system evidence, implementation notes, stack, and next-project navigation.
- `/blog/read` and `/interview/read` now share one focused reading system while preserving their distinct information structures: an article index for Writing and an expandable knowledge tree for Interview.
- Existing reading behavior remains intact, including URL-backed selection, previous and next navigation, Markdown rendering, automatic heading extraction, table of contents, folder expansion, and direct links from landing pages.
- All public inner routes now use the JIXU SYSTEMS navigation rather than falling back to the retired purple navigation.
- Production lint and build completed successfully. Browser verification confirmed three portfolio rows; six LinkRag evidence rows; three project facts; a valid next-project link; three article index entries; eight rendered interview tree entries; both table-of-contents panels; and no horizontal overflow on the verified desktop viewport.

## Portfolio Chinese hero typography refinement

- Reference: `codex-clipboard-4efe4030-e0c6-4688-a196-fb267209347d.png`, where the oversized brush headline was constrained by a narrow two-column grid and broke individual Chinese characters into unintended lines.
- The headline is now the concise single-line statement `把作品，写成工程证据。`, set in the editorial Chinese serif rather than the decorative brush face used on the Home page.
- The hero hierarchy is now three explicit layers: archive metadata, one uninterrupted headline, then a ruled description-and-filter row.
- Desktop browser verification at `1280px` measured a `1038px × 66px` single-line headline, a `400px` hero, three project rows, and no horizontal overflow.
- Narrow screens intentionally release the no-wrap rule and use a smaller responsive title, preventing viewport overflow without reintroducing one-character line breaks.

final result: passed
