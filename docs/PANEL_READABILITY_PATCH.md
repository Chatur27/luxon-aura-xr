# Aura v1.2.1 — Panel Readability and Anatomy Annotation Patch

## Anatomy connector lines

The lines in the Anatomy scene are **leader lines**. They connect each visual hotspot marker to its text label:

- Optical core
- Spatial audio
- Power cell

In v1.2.0 the leader length overlapped the label text. v1.2.1 reserves physical flex spacing for the line, adds a subtle label backplate, and scales the line at tablet/mobile breakpoints.

## Panel typography

Typography was enlarged across every chapter panel while preserving the fixed-height product cockpit:

1. Overview — features and availability
2. Anatomy — metrics and engineering note
3. Configure — labels, selectors, accessories, total and action
4. Reserve — build summary, specification rows, total and tools

Height-aware `clamp()` values maintain readability on normal desktop screens and automatically reduce density on short windows.
