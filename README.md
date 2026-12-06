# House of Darmoji

An independent venture studio website built with Next.js App Router, React, TypeScript and Tailwind CSS 4.

## Local development

Use Node.js 24 LTS (`nvm use` when nvm is available), then:

```sh
npm install
cp .env.example .env.local
npm run dev
```

Optional: put your Web3Forms browser access key in `NEXT_PUBLIC_WEB3FORMS_KEY`. During migration, copy the value from the previous `VITE_WEB3FORMS_KEY`; Next.js does not read the Vite variable. Without the key, the visible contact form opens an email draft after the visitor chooses Continue in email. Never put private credentials in a NEXT_PUBLIC variable.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

Deploy to a host supporting Next.js on Node 24. This is a Next.js server build, not the previous Vite `dist` deployment. Update hosting build command to `npm run build` and runtime command to `npm start` (or use the host's Next.js integration).

## Structure

- `src/app`: App Router pages, metadata, sitemap, robots and not-found page.
- `src/components`: navigation, form, process disclosure and venture filters.
- `src/sections`: the original seven sections, rendered on the server.
- `src/index.css`: shared responsive design tokens, royal palette and consistent component styles.
- `DESIGN.md`: design direction and constraints.

Original venture, founder, process and philosophy content lives in `src/lib/content.ts`. The hero is text-led; venture details appear in the Challenge section with status filters. There are no invented product previews. Two shipped projects do not imply two commercially validated business models.

The original seven sections and anchor IDs are preserved. Main content is server-rendered and remains visible without animation JavaScript. Reduced-motion preferences are respected. See `CONTENT-AUDIT.md` for the content and design correction audit.

## Compatibility notes

TypeScript remains on 5.9 because the current Next.js lint stack declares TypeScript below 6.1. ESLint remains on the latest 9.x patch because the React, import and accessibility plugins bundled with `eslint-config-next` do not yet declare ESLint 10 compatibility. npm marks ESLint 9 as unsupported upstream; reassess this when the Next.js plugin tree supports 10. Do not bypass those peer requirements with force-install flags.

## Animation sources

Selected React Bits sources are vendored under `src/components/react-bits`, with the full upstream license and provenance. Web Threads is dynamically loaded only for visitors who permit motion; the background respects reduced-motion preferences. The primary CTA uses a bounded Magnet effect. Text and navigation animations preserve server-rendered content and normal keyboard/touch behavior. No `vgpu` dependency is needed by the selected components.

## Responsive verification

See [the founder responsive review](docs/responsive-review.md) for mobile and tablet checks. If a restricted build environment blocks Turbopack's local worker port, `npm run build -- --webpack` uses Next.js's bundled webpack compiler; this production build has been validated.
