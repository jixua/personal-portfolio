# Admin login design QA

## Comparison target

- Source visual truth: `/Users/jixu/.codex/attachments/2628e053-95b8-4d82-b250-772d07968d5a/pasted-text.txt`
- Source type: renderable React/Tailwind component specification. The selected adaptation intentionally removes the Google button, the `or` divider, and the forgot-password link; account/password login remains the only authentication path.
- Implementation: `/Users/jixu/.codex/worktrees/32e8/personal-portfolio/src/components/ui/AdminLogin.tsx`
- Desktop screenshot: `/Users/jixu/.codex/visualizations/2026/08/14/019fff12-16f9-7d33-a140-d2d7d792cbfb/admin-login-desktop-1440.png`
- Mobile screenshot: `/Users/jixu/.codex/visualizations/2026/08/14/019fff12-16f9-7d33-a140-d2d7d792cbfb/admin-login-mobile-final.png`
- State: unauthenticated, empty form, email field focused. Interaction checks also covered password visibility and invalid-credentials feedback.

## Viewport and normalization

- Source desktop sizing: `max-w-4xl` split card with a declared 600 CSS-pixel visual panel; no raster density is present in the source.
- Implementation desktop: 1440 x 900 CSS pixels at device scale 1; screenshot 1440 x 900 pixels. Card measured 980 x 602 CSS pixels.
- Implementation mobile: 390 x 844 CSS pixels at device scale 1; screenshot 390 x 846 pixels because the document is two pixels taller than the viewport. Card measured 343 x 748 CSS pixels. Body scroll width remained below viewport width, so there is no horizontal overflow.
- The source is code rather than a raster mock, so density normalization is not applicable. Layout measurements, declared classes, visible hierarchy, and rendered screenshots were compared directly.

## Full-view comparison evidence

- The reference's centered split-card composition, light blue-to-indigo background, left animated dot-route panel, white form panel, rounded corners, border, and soft elevation are all present.
- The administrator context replaces the travel copy without changing the source hierarchy: icon, small eyebrow, display title, supporting text, credentials, and primary action.
- The user-requested product constraint is visible: no Google login, social-login divider, registration, or forgot-password action appears.
- At the mobile breakpoint the left visual panel is removed, the brand is condensed above the form, and the form remains fully usable in a single column.

## Focused-region comparison evidence

- Form controls were inspected separately because their details are too small in the full view. Labels, required markers, 48-pixel inputs, visible focus ring, placeholder contrast, password toggle, 49-pixel primary button, and disabled/loading affordance follow the reference proportions.
- The dot-route panel was inspected after animation settled. Dots remain crisp at high-density screens because the canvas accounts for device pixel ratio; moving routes retain the source's blue path and glow language.
- Icons come from the existing `lucide-react` dependency. No Google logo or custom inline SVG was introduced.

## Required fidelity surfaces

- Fonts and typography: passed. Existing Inter/PingFang stack is retained; heading, label, helper, and monospaced eyebrow weights establish the same hierarchy as the source while supporting Chinese copy.
- Spacing and layout rhythm: passed. Desktop card proportions and 600-pixel target height match the source intent; mobile spacing avoids horizontal overflow and preserves 44+ pixel touch targets.
- Colors and visual tokens: passed. Blue/indigo gradients, cool gray text, white form surface, subtle borders, focus ring, and red error state remain coherent and accessible.
- Image quality and asset fidelity: passed. The source contains no raster imagery. The route map remains a responsive canvas effect from the selected component, and all UI icons use the existing icon library.
- Copy and content: passed. Copy is administrator-specific and concise. Only account/password login is exposed, as requested.

## Interaction and runtime checks

- Password toggle changed the input type `password -> text -> password` and updated its accessible label.
- Invalid credentials displayed the server response `用户名或密码错误` in a visible `role=alert` region.
- The `返回主站` link navigated to `/` and browser history returned cleanly to `/admin/login`.
- Desktop and mobile production previews had no console warnings or errors.
- Reduced-motion preference disables entrance and route-loop motion while preserving the complete visual state.
- Existing authentication endpoint, token key, verification flow, and post-login admin shell are unchanged.

## Findings

- No actionable P0, P1, or P2 differences remain.
- P3: the 390-pixel mobile document is two pixels taller than the viewport due to border rounding. It does not clip controls or introduce horizontal overflow and is acceptable.

## Comparison history

- Pass 1: the first desktop capture occurred during the entrance transition, so it was discarded as an invalid state comparison.
- Fix: waited for the motion state to settle and recaptured the same route.
- Pass 2: production desktop 1440 x 900 and mobile 390 x 844 captures showed the intended settled state. No P0/P1/P2 fixes were required.

## Implementation checklist

- [x] Preserve the existing administrator login API and token flow.
- [x] Remove social login, divider, registration, and password-recovery paths.
- [x] Implement desktop and mobile responsive states.
- [x] Verify password visibility, loading/error affordances, console, and overflow.
- [x] Pass TypeScript, tests, production build, and diff checks.

final result: passed
