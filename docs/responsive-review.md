# Founder responsive review

Reviewed on 6 December 2026 using the local Next.js preview.

## Viewports inspected

- 320 × 740: narrow mobile; portrait frame and long surname fit the content width.
- 390 × 844: mobile; reviewed both portraits, biographies, wrapping tags and all social links while scrolling.
- 768 × 1024: tablet; reviewed both columns and aligned names, roles, biographies, tags and social rows.
- 1440 × 1100: desktop alignment reviewed during the preceding founder update.

Both portraits use the same responsive frame dimensions and bottom-centered contain sizing. Desktop/tablet cards share grid rows, allowing the longer biography to determine row height without fixed text heights. Mobile profiles stack naturally. No rotation or translation is applied to portraits. Scroll position controls only opacity and blur, with a fully sharp plateau in the main viewing area. Reduced-motion preferences bypass these effects. Source portraits retain transparent alpha and are served with Next Image quality 95.

## Validation

- ESLint passed.
- TypeScript passed.
- `git diff --check` passed.
- `npm run build -- --webpack` passed, including static page generation.
- Default Turbopack build could not complete because this execution environment denied the local port binding used during CSS processing. The webpack production build succeeded without source changes.

Browser checks used resized desktop browser viewports, rather than physical mobile devices. Operating-system reduced-motion behavior is handled in code; no OS setting was changed during this review.
