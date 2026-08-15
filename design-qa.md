# Blog hero and orbital sphere merge QA

## Visual truth and implementation

- Existing hero capture: `/Users/jixu/.codex/visualizations/2026/08/14/019fffbc-b1e9-7770-9d37-cee64048ef28/blog-hero-before-orbit-move.png` (1287 x 1020 pixels).
- Orbital visual reference: `/var/folders/hz/b8t5g29j71b5cpf22bvdflgw0000gn/T/codex-clipboard-afe76728-eb58-4851-9d38-0da15b881299.png` (1302 x 924 pixels).
- Tall-screen spacing report: `/var/folders/hz/b8t5g29j71b5cpf22bvdflgw0000gn/T/codex-clipboard-b32b855d-8c7b-4fe2-8cd1-ec614a820e09.png` (1863 x 1838 pixels).
- Merged desktop implementation: `/Users/jixu/.codex/visualizations/2026/08/14/019fffbc-b1e9-7770-9d37-cee64048ef28/blog-hero-orbit-merged-desktop.png` (1287 x 1020 pixels).
- Merged mobile implementation: `/Users/jixu/.codex/visualizations/2026/08/14/019fffbc-b1e9-7770-9d37-cee64048ef28/blog-hero-orbit-merged-mobile.png` (375 x 812 pixels).
- Combined comparison: `/Users/jixu/.codex/visualizations/2026/08/14/019fffbc-b1e9-7770-9d37-cee64048ef28/blog-hero-orbit-merged-comparison.png`.
- Tall-screen fixed implementation: `/Users/jixu/.codex/visualizations/2026/08/14/019fffbc-b1e9-7770-9d37-cee64048ef28/blog-hero-orbit-tall-screen-fixed.png`.
- Tall-screen before/after comparison: `/Users/jixu/.codex/visualizations/2026/08/14/019fffbc-b1e9-7770-9d37-cee64048ef28/blog-hero-orbit-tall-screen-comparison.png`.
- Implementation route: `http://localhost:3001/blog`.

## Viewports and state

- Desktop viewport: 1302 x 1032 CSS pixels at device scale 1. Browser-owned edges produce a 1287 x 1020 capture.
- Mobile viewport: 390 x 844 CSS pixels at device scale 1. Browser-owned edges produce a 375 x 812 capture.
- Tall desktop viewport: 1863 x 1838 CSS pixels at device scale 1, matching the user's screenshot dimensions.
- State: Chinese Blog landing page at scroll position zero with the title, description, navigation pills, and animated orbital sphere visible together.
- The desktop hero begins at y=76 and ends at y=1032, exactly filling the viewport below the fixed navigation. The Blog content begins at y=1032.
- The mobile hero begins at y=68 and ends at y=844, exactly filling the viewport below the mobile navigation.
- One `.writing-orbit` instance remains and it is a direct child of `.writing-hero`; the former bottom instance is absent.

## Full-view comparison evidence

- The former hero, the orbital reference, and the merged implementation were opened together in one comparison image.
- The merged hero preserves the original title, description, two anchor buttons, metadata, typography, and page background.
- The three orbital arcs and particle hemisphere retain the reference composition while occupying the lower half of the same first-screen canvas.
- The text remains visually dominant in the upper half; the sphere starts below the primary actions and does not obscure content.
- The next Blog section begins immediately after the first viewport, so the title and sphere read as one page rather than two disconnected sections.
- At the tall desktop viewport, the hero is capped at 980px: it begins at y=76, ends at y=1056, and the Blog section follows immediately. The first orbital node begins at y=518 rather than being pushed below y=1100.

## Focused mobile evidence

- The first mobile pass showed the second Chinese title line wrapping into an orphaned third line containing only `识。`.
- The final mobile capture uses a 36px display size and 41.4px line height, producing the intended balanced two-line title.
- Actions, supporting copy, arcs, all eight logo nodes, and the particle hemisphere remain visible within the first mobile screen without horizontal overflow.

## Required fidelity surfaces

- Fonts and typography: passed. Existing fonts, weights, letter spacing, and hierarchy are preserved; the mobile title now has balanced wrapping.
- Spacing and layout rhythm: passed. Desktop and mobile heroes occupy one navigation-adjusted viewport, with clear separation between text/actions and the orbital visual.
- Colors and visual tokens: passed. The sphere inherits the Blog background and retains neutral rings, white nodes, blue particles, and restrained accent colors.
- Image and icon fidelity: passed. The current AI brand marks remain vector icons from the installed icon library; no placeholders were introduced.
- Copy and content: passed. No title, description, navigation label, or destination was changed.
- Responsiveness and accessibility: passed. No desktop or mobile horizontal overflow was detected; reduced-motion behavior and decorative-canvas semantics remain intact.

## Interaction and runtime checks

- The Blog and Interview Notes pills remain functional anchors to their existing page sections.
- The orbital node and particle animation remains active inside the hero and still respects `prefers-reduced-motion`.
- Browser inspection found no application runtime error. Development-only Vite websocket and React DevTools messages remain unrelated to page behavior.
- `npm run lint`, `npm run build`, and `git diff --check` passed. The build retains the project's existing environment and large-chunk warnings.

## Findings and comparison history

- Pass 1 P2: mobile Chinese heading wrapped to three lines, leaving an orphaned `识。` on the third line.
- Fix: reduced the mobile hero display size from 42px to 36px and set a 1.15 line height.
- Pass 2 P2: the title rendered correctly, but the mobile actions and the first orbital arc were separated by an oversized empty band.
- Fix: tightened hero padding, heading/description gaps, and action margins; increased the mobile orbital radius from 82% to 98% of viewport width; compressed mobile node angles toward the visible upper arc so all eight marks remain on screen.
- Pass 3: the title and controls form one compact content block, the first arc begins directly beneath it, all eight nodes remain visible, and no overflow is introduced.
- Pass 4 P2: the user's 1863 x 1838 screenshot exposed a tall-viewport regression. `height: calc(100svh - 76px)` expanded the hero to the full 1762px available height, pushing the complete orbit composition to the bottom and leaving a large empty middle region.
- Fix: capped desktop `.writing-hero` at 980px while retaining its 780px minimum and viewport-responsive height below that cap. Mobile explicitly keeps `max-height: none` so its existing full-screen composition is unchanged.
- Pass 5: at the same 1863 x 1838 viewport, the sphere now begins directly beneath the title/actions, the hero ends at y=1056, the Blog section follows without dead space, and no horizontal overflow is present.
- P3: the lowest logo nodes intentionally approach the viewport edges, matching the original orbital reference's clipped-edge composition.

final result: passed

---

# Blog Interview Article Layout QA — 2026-08-15

## Comparison target

- Source visual truth: `/var/folders/hz/b8t5g29j71b5cpf22bvdflgw0000gn/T/codex-clipboard-a1d94966-7f33-4965-92e1-96b1b335b670.png`
- Implementation: `/private/tmp/personal-portfolio-article-layout-qa/implementation-1620x1156.png`
- Route: `http://127.0.0.1:3001/blog?qa=article-layout#interview`
- Viewport: 1620 × 1156 CSS px, device density 1.
- Source pixels: 1620 × 1156. Implementation pixels: 1620 × 1156. No density normalization required.
- State: English page chrome, `操作系统` selected in the interview directory, complete article content visible.

## Requested structural change

- Preserved the left directory and search.
- Removed the middle pseudo knowledge graph, including nodes, relation hint, and Auto Layout control.
- Removed the complete right preview column.
- Replaced both regions with one wide article reader that renders the selected document's complete Markdown content.
- Replaced question terminology with note terminology and updated the section copy to describe direct reading by category.

## Visual comparison

- Full-view comparison was performed with the source and implementation at identical pixel dimensions and interaction state.
- The window chrome, border radius, dividers, neutral palette, cyan selected state, mono labels, and directory proportions remain consistent with the source.
- The intentional two-column redesign gives the article a readable line length and clear hierarchy without leaving a blank third column.
- A separate focused crop was not required because the complete component, directory labels, article typography, spacing, and selected state are legible in the same-size full-view captures.

## Required fidelity surfaces

- Typography: retained the existing mono interface labels and Noto Serif article hierarchy; line height and measure remain readable.
- Spacing and layout: the 256 px directory is preserved; the article uses a centered readable measure with responsive horizontal padding.
- Colors and tokens: retained the existing white, neutral gray, teal, and cyan states without introducing a new palette.
- Images and assets: this component contains no raster imagery; existing header marks and icons remain unchanged.
- Copy and content: relationship/question language was removed; headings now describe browsing notes by category and reading them in place.

## Interaction and runtime checks

- Selecting `计算机网络` in the left directory updated the article heading and body in place.
- Returning to `操作系统` restored its complete article.
- Runtime DOM contains zero `.notes-graph` and zero `.notes-preview` regions.
- Browser console inspection returned no warnings or errors.
- `npm run lint`, `npm run build`, and `git diff --check` passed.

## Findings

- No actionable P0, P1, or P2 differences remain for the requested redesign.
- No follow-up P3 polish is required for handoff.

final result: passed

---

# Home Project Coverflow and Capability List QA — 2026-08-15

## Visual truth and implementation

- Section placement and content source: `/var/folders/hz/b8t5g29j71b5cpf22bvdflgw0000gn/T/codex-clipboard-7a2dd6c7-e818-4466-8c88-36e2390fae99.png` (1518 x 1632 pixels).
- Coverflow behavior source: `/Users/jixu/Downloads/fang-blog-coverflow-card-effect-20260815.zip`, specifically `src/components/ui/coverflow-carousel.tsx` and its `src/app/globals.css` styles.
- Desktop implementation: `/private/tmp/home-project-coverflow-desktop-top.png` at the default 1280 x 720 browser viewport, device scale 1.
- Mobile implementation: `/private/tmp/home-project-coverflow-mobile-final.png` at 390 x 844 CSS pixels, browser capture 375 x 812 pixels, device scale 1.
- Restored capability list: `/private/tmp/project-capabilities-list-desktop.png` at the default 1280 x 720 browser viewport.
- Combined source and implementation comparison: `/private/tmp/project-coverflow-comparison.png`.
- Verified routes: `http://127.0.0.1:3001/#how-it-works` and `http://127.0.0.1:3001/portfolio/4`.

## State and full-view comparison evidence

- Home keeps the existing `Selected Projects` heading, title, supporting copy, project images, project copy, and route destinations from the supplied section screenshot.
- The former three-column project list is replaced only inside this section by the zip-derived coverflow composition: one dominant center card, two angled adjacent cards, depth, circular previous/next controls, and pagination.
- Project detail no longer contains the coverflow. `Capabilities and decisions` is restored to the original numbered vertical list with title, detail, and evidence action per row.
- The featured technical note now resolves its cover from the same per-blog mapping used by the Blog page. The current `高并发分布式序列号生成器设计` card displays `distributed-sequence-generator.webp`, not the unrelated anime image.

## Focused region comparison evidence

- Desktop project cards use each project's real image, project number, category, title, and description. The active detail below exposes the complete stack and route without duplicating a second list layout.
- At 390 x 844, the active card is centered, neighboring cards remain partially visible, both navigation controls stay reachable, and the section heading wraps without horizontal overflow.
- The restored capability list aligns its four columns consistently and no longer overlaps the section heading.

## Required fidelity surfaces

- Fonts and typography: passed. The existing Home display sans, project serif, mono metadata, and project-detail hierarchy are preserved.
- Spacing and layout rhythm: passed. The Home project section retains its surrounding white space while changing only the project presentation; the detail list returns to the established row rhythm.
- Colors and visual tokens: passed. White surfaces, restrained cyan outlines, neutral borders, and existing text colors match the current site system.
- Image quality and asset fidelity: passed. All three project cards use the existing project images; the latest blog card uses its mapped editorial illustration with the expected crop.
- Copy and content: passed. Project titles, descriptions, stacks, destinations, capability copy, evidence URLs, and blog metadata remain data-backed.
- Responsiveness and accessibility: passed. Labeled carousel region, card buttons, navigation controls, pagination, keyboard arrows, pointer drag, live active detail, and mobile stacking are present.

## Interaction and runtime checks

- Home next control changed the active project from `01 / 03 LinkRag` to `02 / 03 LinkCV` and retained `/portfolio/2` as its destination.
- The production build on port 3001 rendered both affected routes without browser console warnings or errors.
- `npm run lint`, `npm run build`, and `git diff --check` passed. Existing environment and large-chunk advisory warnings remain non-blocking.

## Findings and comparison history

- Pass 1 P1: the long-running development process on port 3001 served stale CSS, leaving the capability card text unstyled and overlapping the heading.
- Fix: replaced that process with the current production build on the same port and rechecked the actual user-facing URL.
- Pass 2: desktop Home coverflow and restored detail list rendered correctly; next navigation activated LinkCV.
- Pass 3 P2: on the first mobile load, the active project card had no initial transform and appeared shifted to the right.
- Fix: added a CSS centering fallback and triggered measurement/paint from the first card ref after layout.
- Pass 4: the active mobile card is centered with visible neighboring cards and reachable controls; console inspection is clean.

final result: passed

---

# Capability Coverflow QA — 2026-08-15

## Visual truth and implementation

- Source package: `/Users/jixu/Downloads/fang-blog-coverflow-card-effect-20260815.zip`.
- Source truth inspected from the extracted `src/components/ui/coverflow-carousel.tsx` and `src/app/globals.css`: centered square card, perspective depth, angled adjacent cards, circular previous/next controls, dot pagination, drag/inertia/snap behavior, keyboard arrows, and selected-card detail below.
- Desktop implementation capture: `/private/tmp/capability-coverflow-production.png` at the default 1280 x 720 browser viewport.
- Mobile implementation capture: `/private/tmp/capability-coverflow-mobile.png` at 390 x 844 CSS pixels.
- Implementation route: `http://127.0.0.1:4188/portfolio/4`.

## Full-view comparison evidence

- The archive's coverflow geometry is preserved: one dominant centered card, two partially visible neighboring cards, `rotateY` perspective, depth-based opacity and stacking, side navigation, pagination, and a separate active-detail panel.
- The card content was intentionally mapped to the existing LinkRag capability data instead of retaining archive demo copy; all six capability points have one card each.
- The surrounding section remains on the portfolio's white editorial canvas, using its existing serif, mono metadata, cyan accent, border, and spacing tokens so the module no longer reads as a disconnected insert.
- The former left-column section split is removed. The heading, coverflow, pagination, and active detail now occupy the full content width.

## Focused mobile evidence

- At 390 x 844, the active card remains centered and readable while neighboring cards stay outside the primary reading area.
- Previous/next controls remain reachable at the card edges, pagination remains visible, and the active title, description, and evidence link stack into one column without horizontal overflow.

## Required fidelity surfaces

- Typography and hierarchy: passed. Existing project typefaces and metadata hierarchy are retained inside the archive's card composition.
- Spacing and layout rhythm: passed. The section is full-width and the active-detail panel follows the cards without the former oversized left gutter.
- Colors and visual tokens: passed. The archive interaction is adapted to the current white/cyan editorial palette with restrained per-card tints.
- Copy and content: passed. Six existing capability records map one-to-one to six cards; evidence URLs are preserved.
- Responsiveness and accessibility: passed. The carousel has a labeled region, focusable frame, labeled controls, live active detail, keyboard arrows, pointer drag support, and mobile stacking.

## Interaction and runtime checks

- Next control changed the active detail from `01 / 06` to `02 / 06`.
- ArrowRight changed the active detail from `02 / 06` to `03 / 06` after focusing the carousel.
- Pagination, card selection, looping, pointer drag/inertia, and snap are implemented from the archive interaction model.
- Production-build browser console returned no warnings or errors.
- `npm run lint`, `npm run build`, and `git diff --check` passed. The build retains the project's existing `NODE_ENV` and large-chunk advisory warnings.

## Findings and comparison history

- Pass 1 P1: port 3001 served stale assets, so the new card markup appeared without its CSS.
- Fix: rebuilt the project and opened a clean preview from the current checkout on port 4174.
- Pass 2: desktop and mobile geometry, card tints, hierarchy, navigation, pagination, and active detail matched the intended coverflow behavior.
- Pass 3: validated the production build on port 4188; the same layout rendered and the console was clean.

final result: passed

> Superseded on 2026-08-15: this capability coverflow was moved from the project-detail page to the Home project showcase. The current verification is `Home Project Coverflow and Capability List QA — 2026-08-15`.

final result: passed

---

# Home Project Coverflow Simplification QA — 2026-08-15

## Requested changes

- Removed the three project-position pagination dots beneath the coverflow.
- Removed the active project's technology-stack chips.
- Removed the active project's individual `View project / 查看项目` link.
- Preserved the project title and description, previous/next controls, card selection and drag behavior, and the single `View all projects / 查看全部项目` CTA.

## Verification

- The production build on `http://127.0.0.1:3001/` shows the active-project detail as a two-column title and description block with no extra metadata or per-project link.
- The rendered accessibility tree contains no `Select project` pagination control and no `View project` link in the project section; `View all projects` remains linked to `/portfolio`.
- Browser console inspection returned no warnings or errors.
- `npm run lint`, `npm run build`, and `git diff --check` passed. Existing Vite `NODE_ENV` and large-chunk advisory messages remain non-blocking.

final result: passed

---

# Home Project Detail Vertical Rhythm QA — 2026-08-15

## Requested correction

- Replaced the two-column active-project detail layout with a single vertical reading flow.
- Project metadata and title now appear first; the description starts 18px below the title instead of sharing the same row.
- The single `View all projects / 查看全部项目` CTA remains centered below the detail.

## Verification

- Production preview on `http://127.0.0.1:3001/` visually shows `LinkRag` with its description directly underneath.
- Runtime geometry check confirmed the description top is below the heading bottom.
- Browser console inspection returned no warnings or errors.
- `npm run lint`, `npm run build`, and `git diff --check` passed.

final result: passed

---

# Home Project Card Label Removal QA — 2026-08-15

## Requested correction

- Removed the category label overlay from the upper-left corner of every project-card image.
- Preserved the project images, metadata, titles, descriptions, carousel controls, and active-card styling.

## Verification

- Production preview on `http://127.0.0.1:3001/` shows all three project images without overlay labels.
- Runtime DOM inspection confirmed three project cards and zero `.project-flow__media > span` label nodes.
- Browser console inspection returned no warnings or errors.
- `npm run lint`, `npm run build`, and `git diff --check` passed.

final result: passed

---

# Home Engineering Practice Background QA — 2026-08-15

## Requested correction

- Changed the second Home module, `Engineering Practice`, from the warm off-white `#fdfdfb` to `#ffffff`.
- Preserved all module content, cards, imagery, spacing, typography, and motion.

## Verification

- Runtime computed styles confirm the Home hero, Engineering Practice module, and following capability gallery all render as `rgb(255, 255, 255)`.
- The section boundary now reads as one continuous white canvas without an unintended color shift.
- Browser console inspection returned no warnings or errors.
- `npm run lint`, `npm run build`, and `git diff --check` passed.

final result: passed

---

# Blog Interview Explorer Stats Row Removal QA — 2026-08-15

## Requested correction

- Removed the complete statistics and actions row inside the interview knowledge-base window.
- Removed the four counters and the `Knowledge Map / Open Library` controls from that row in both languages.
- Preserved the section-level question/domain badges above the window and all directory, graph, preview, search, and note interactions.

## Verification

- Runtime DOM inspection confirms zero `.notes-stats` rows.
- The knowledge-base title bar bottom and workspace top share the same coordinate, confirming the workspace follows immediately with no residual gap.
- Browser console inspection returned no warnings or errors.
- `npm run lint`, `npm run build`, and `git diff --check` passed.

final result: passed

---

# Blog Interview Directory Collapse Logic QA — 2026-08-15

## Fix

- Replaced the `expanded.size === 0` reinitialization condition with a one-time initialization ref.
- The first two directories still open after the initial data load.
- An intentionally empty expanded set is now preserved instead of being mistaken for an uninitialized state.

## Verification

- Collapsing `408` and then `场景题` leaves every top-level directory collapsed.
- Opening and closing `框架` also leaves every directory collapsed.
- Opening `408`, cycling the nested `数据结构` folder, and closing `408` leaves all folders collapsed.
- Browser console inspection returned no warnings or errors.
- `npm run lint`, `npm run build`, and `git diff --check` passed.

final result: passed
