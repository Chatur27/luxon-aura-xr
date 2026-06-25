# Aura v1.2.0 Viewport-Fit Layout

## Objective

Aura must behave like a product cockpit rather than a conventional scrolling webpage. The entire experience is constrained to the browser's usable viewport and reorganises itself according to width, height and orientation.

## Layout modes

### Desktop

Three simultaneous zones: narrative, live 3D product stage and control/review panel. Header and specification strip use compact fixed rows. Height-aware spacing and typography prevent overflow on common 1366×768 laptops.

### Tablet

The narrative and product stage remain in a two-column composition. Overview and Anatomy leave the stage unobstructed. Configure and Reserve introduce a floating control rail over the right edge of the stage.

### Mobile portrait

Overview and Anatomy allocate the viewport between compact narrative content and the product stage. Configure and Reserve use three rows: condensed narrative, product stage and a compact lower control cockpit.

### Mobile landscape

A three-column layout places narrative, product and controls side by side to avoid a shallow vertical stack.

## Scrolling policy

The document itself never scrolls. Only exceptionally shallow viewports below 500 px may internally pan the control panel as a safety fallback when browser chrome leaves insufficient usable height.
