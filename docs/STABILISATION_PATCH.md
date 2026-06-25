# Aura v1.1.1 stabilisation patch

## Problems addressed

### Blank stage during refresh

The dynamic import loader could disappear before the WebGL canvas had completed its first usable render. The product stage could therefore appear blank between JavaScript readiness and graphics readiness.

### Abrupt product reappearance

The live canvas was displayed immediately when it mounted, allowing the model to pop into view in a single frame.

### Hard chapter cuts

Story and control-panel content changed in the same render without an exit phase, while the 3D object moved smoothly. The difference made chapter changes appear like visual glitches.

## Patch design

- A CSS-drawn visor remains present from the first HTML render.
- WebGL readiness is measured inside the render loop rather than inferred from module loading.
- Three completed frames are required before the live canvas is marked ready.
- Canvas and fallback visibility use coordinated opacity transitions.
- WebGL loss and restoration events update the stage state.
- An error boundary preserves the surrounding interface and offers a retry action.
- Chapter navigation uses exit, swap and entrance phases.

## Known external factor

A whole-browser scale change captured in the source recording could not be traced to application-level zoom or transform code. Browser zoom, display scaling and video-editor crop effects should be checked separately at a fixed 100% browser zoom.
