# React Bits source attribution

WebThreads.tsx, WebThreads.css and Magnet.tsx are adapted from David Haz's React Bits:
https://github.com/DavidHDev/react-bits

Retrieved 2026-12-06 from the TypeScript + CSS variants:

- `src/ts-default/Backgrounds/WebThreads/`
- `src/ts-default/Animations/Magnet/`

License: MIT + Commons Clause. The complete upstream notice is retained in LICENSE.md. These components are incorporated into the House of Darmoji website, not redistributed as a component product.

Local adaptation: settings refs are updated in effects rather than during render. HeroAtmosphere lazy-loads Web Threads, caps DPR, removes the animated background when reduced motion is requested. Magnet is limited to a 4px offset on one primary CTA.

HeroTitle is an original progressive Web Animations implementation inspired by the Blur Text reveal. Navbar's label roll and mobile entry sequence are adaptations of the interaction patterns reviewed in Pill Nav and Staggered Menu; those larger implementations and their dependencies were not copied into this project.

## Selection review

Reviewed the official catalogue across text, backgrounds, components, animations and micro-interactions. Inspected TypeScript source for Aero Shards, Web Threads, Light Tunnel, Lightfall, Blur Text, Pill Nav, Staggered Menu, Fade Content and Magnet.

Selected Web Threads for a transparent, configurable full-width background. Aero Shards adds a particle sculpture and vgpu dependency; Light Tunnel creates a stronger depth/focal-point effect; Lightfall's falling streaks suit a more cinematic direction. The selected Web Threads implementation uses WebGL2 directly and has no additional rendering dependency.

Skipped scrolling stacks, forced carousels, cursor replacements, repeated glowing borders and text scrambling to preserve readable, open layouts. The existing native process disclosures and venture filters remain the primary content interactions.
