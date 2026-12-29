# Design QA — Apple-inspired portfolio UI

final result: blocked

## Source and captures

- Requested direction: Apple iOS system UI for the existing portfolio, with public content and interactions retained.
- Guidance source: [Apple Human Interface Guidelines — Designing for iOS](https://developer.apple.com/design/human-interface-guidelines/designing-for-ios) and [Materials](https://developer.apple.com/design/human-interface-guidelines/materials).
- Figma source: existing file [Personal HQ redesign](https://www.figma.com/design/HwlMKYKdiCO2cd7yoWNVfS). The connected Figma tool rejected reads and writes because the Starter plan call limit was reached, so this file still contains the earlier design direction and is not evidence for the new system.
- Implementation: `src/styles.css`, `src/routes/__root.tsx`, `src/components/layout/navbar.tsx`, `src/components/layout/footer.tsx`, `src/components/home/hero.tsx`, and the existing shared route components. Private visual boundary: `src/components/admin/admin-shell.tsx` and `src/routes/login.tsx`.
- Implementation views were inspected in the live site and production preview: homepage, project archive, instrument index, QuCPL Lite, project detail, and blog detail. The browser capture API did not provide a local screenshot file, so no screenshot path is claimed.
- Viewport evidence: browser capture at 1270 × 720 CSS pixels. The browser did not expose a way to set a 390 × 844 viewport.

## Review

- Typography: system-first SF/Apple font stack, compact system labels, large high-contrast headings; no external font dependency.
- Layout rhythm: consistent centered content widths, more generous section spacing, rounded grouped cards and pill filters, persistent translucent navigation.
- Colors and tokens: Apple-style light/dark surfaces, blue interactive accent, semantic status colors, restrained shadows and borders.
- Image quality: retained the existing orbital illustration and presented it inside a restrained rounded media surface.
- App-specific copy: preserved existing content, project descriptions, route labels, and calls to action.
- Interaction checks: project category filter changes selected state; theme toggle changes between light and dark; QuCPL preset remains interactive; public route shells render in dev and the built preview.
- Production check: `npm run build` passed; the built homepage and project detail rendered in the browser. Typecheck passed.
- Reduced motion: global `prefers-reduced-motion` rules remain, and existing motion components continue to use `useReducedMotion`.
- Private admin and login surfaces now receive the prior palette, font stack, input geometry, and component treatment through `.admin-root` overrides.

## Findings and limitations

- P1: The Figma design system and page frame could not be updated because the connected Starter plan exhausted its Figma MCP tool-call limit. Code tokens and shared styles are implemented, but Figma handoff remains stale.
- P2: 390 × 844 mobile layout and overflow remain unverified because the available browser could not change viewport dimensions.
- No post-implementation Figma screenshot exists for a full-view or focused pixel comparison; the Figma source was rate-limited. QA is therefore blocked rather than marked passed.
