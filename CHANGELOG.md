# Changelog

## 1.2.1 — Panel readability and anatomy annotation patch

- Increased typography throughout all four right-side panels: Overview, Anatomy, Configure and Reserve.
- Improved secondary-text contrast without changing the cinematic visual direction.
- Rebuilt anatomy hotspot spacing so the connector/leader lines sit between the marker and label instead of crossing through the text.
- Added subtle label backplates for better readability over the 3D visor.
- Preserved the fixed viewport layout and no-document-scroll behaviour introduced in v1.2.0.

## 1.2.0 — Viewport-fit layout rebuild

- Rebuilt the application shell as a fixed `100dvh` product cockpit with no document-level scrolling.
- Rebalanced the desktop composition so story, 3D product and controls remain visible together on common laptop displays.
- Added a compact tablet rail: overview/anatomy preserve the full product stage while configure/review use a floating control panel.
- Replaced the former long mobile stack with scene-aware viewport layouts.
- Added dedicated mobile configure and review grids that fit inside the lower cockpit region.
- Added a landscape-phone three-column composition.
- Added short-height density rules for 1366×768-class laptops and small browser windows.
- Retained a hidden internal-panel overflow fallback only for exceptionally shallow viewports below 500 px; the webpage itself remains locked.
- Preserved the v1.1.2 hydration fix and the v1.1.1 WebGL/loading stabilisation work.

## 1.1.2 — Hydration stability hotfix

- Prevented the chapter navigation buttons from rendering different `disabled` attributes during server rendering and initial client hydration.
- Added a deterministic mount gate so button availability is applied immediately after hydration without triggering React mismatch warnings.
- Retained the v1.1.1 loading, WebGL recovery and scene-transition stabilisation changes.

## 1.1.1 — Stabilisation Patch

- Added a persistent CSS product fallback during dynamic import and WebGL startup.
- Added first-frame readiness signalling before the 3D canvas becomes visible.
- Added a controlled canvas crossfade to remove abrupt model pop-in.
- Added WebGL context-loss and context-restoration loading handling.
- Added unsupported-WebGL and scene-error fallback states with retry support.
- Added two-stage exit and entrance transitions for chapter story and control panels.
- Added stable scrollbar allocation and horizontal overflow protection.
- Preserved reduced-motion behaviour across the new transitions.

## 1.1.0 — Product Experience Rebuild

- Rebuilt the site as a compact four-chapter product experience.
- Added an exploded 3D anatomy scene and interactive hotspot labels.
- Added finish, optics, storage, fit and accessory configuration.
- Added live pricing, review, copy and specification download actions.
- Added reserve concept modal with no data collection.
- Improved desktop composition, mobile layout, accessibility and motion controls.
- Reconfigured the project for direct Vercel deployment.

## 1.0.0

- Initial cinematic visor hero and basic finish configurator.
