# Architecture

## Rendering split

- `app/page.tsx` renders the main experience entry point.
- `components/aura-experience.tsx` owns chapters, configuration state, pricing, loading state, transition sequencing and recovery controls.
- `components/xr-scene.tsx` owns the React Three Fiber scene, procedural product model and render-readiness lifecycle.
- The 3D scene is dynamically imported client-side so the page shell renders before the WebGL bundle is ready.

## Stabilised scene lifecycle

1. The page renders an immediate CSS visor fallback.
2. Browser WebGL capability is checked after hydration.
3. The dynamic 3D component mounts behind the fallback.
4. `SceneLifecycle` waits for three rendered frames before signalling readiness.
5. The canvas crossfades in and the fallback crossfades out.
6. A WebGL context-loss event returns the stage to the restoring fallback.
7. A restored context must render three fresh frames before the canvas is revealed again.
8. Render errors produce a controlled retry state.

## Chapter transition lifecycle

- Navigation begins with a 150 ms exit phase.
- The active chapter changes only after the exit phase completes.
- Story and control panels then use a coordinated 430 ms entrance animation.
- Reduced-motion users receive immediate chapter changes without decorative transitions.

## Performance choices

- capped device pixel ratio
- compact procedural geometry
- no external 3D asset download
- reduced-motion preference support
- dynamic client-side 3D import
- controlled first-frame reveal
- stable internal scrollbar allocation
- direct Vercel deployment
