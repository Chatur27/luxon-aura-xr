# LUXON AURA XR

A cinematic, viewport-locked 3D product-launch and configuration experience for a fictional spatial-computing visor.

## Experience

- Four interactive chapters: Overview, Anatomy, Configure and Reserve
- Procedural React Three Fiber product model with exploded engineering view
- Live finish, optical mode, storage, fit and accessory configuration
- Dynamic pricing and review summary
- Copyable and downloadable configuration specification
- Non-scrolling viewport-fit desktop, tablet, mobile and landscape layouts
- Reduced-motion and WebGL fallback support
- Built for direct Vercel deployment

## v1.2.1 viewport-fit redesign

- The document is locked to the available browser viewport (`100dvh`)
- Desktop story, product and configuration zones remain visible without page scrolling
- Tablet configuration appears as a compact floating product rail
- Mobile scenes reorganise dynamically instead of forming a long stacked page
- Configure and Reserve use compact two-column control layouts on phones
- Dedicated landscape-phone and short-laptop density rules
- Internal panel panning is reserved only as an emergency fallback for extremely shallow browser heights

## v1.1.2 stabilisation

- Persistent product-stage fallback while the 3D module and WebGL scene initialise
- First-render readiness detection before revealing the live canvas
- Smooth canvas fade-in instead of a one-frame product pop
- Automatic loading fallback during WebGL context loss and restoration
- Graceful static state when WebGL is unavailable
- Retry control if the 3D scene fails to initialise
- Two-phase chapter transitions for story and configuration panels
- Stable scrollbar allocation to reduce avoidable layout movement

## Technology

- Next.js 16
- React 19
- TypeScript
- React Three Fiber / Drei / Three.js
- Lucide icons

## Local development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Validation

```bash
npm run typecheck
npm run lint
npm run build
```

Review the loading state by refreshing the page with browser cache disabled, then test all four chapters at desktop and mobile sizes.

## Deploy to Vercel

Import the GitHub repository in Vercel and keep the defaults:

- Framework preset: Next.js
- Root directory: `./`
- Build command: `npm run build`
- Output directory: leave blank

No environment variables are required.

## Portfolio disclaimer

LUXON AURA XR is a fictional product and an original portfolio concept. It is not affiliated with an existing hardware company and does not process purchases, reservations or personal information.
