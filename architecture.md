# Barangay San Isidro Hub — Architecture & Design

## Product architecture

This is a single-page Vite application with one HTML entry point, a small client-side state store, and view rendering in `src/main.js`. The prototype deliberately has no backend, authentication, database, API, or real save/approval logic. A submitted request is kept in memory for the walkthrough and updates the confirmation/tracking/staff views during the current browser session.

- `index.html`: accessible shell and mount point.
- `src/main.js`: data model, navigation, simulated actions, and view templates.
- `src/styles.css`: responsive visual system and component styling.
- `public/manus-routes.json`: source route manifest for the app's named views.
- `README.md` and `requirements.md`: submission documentation and coverage checklist.

## Design movement

Modern barangay civic editorial: calm, local, and service-first, with the spatial confidence of a public information desk rather than a generic SaaS dashboard.

## Core principles

1. **Orient before asking:** show where the resident is, what the service does, and what happens next.
2. **Warm official clarity:** use civic structure without making the interface feel bureaucratic.
3. **Visible progress:** every request state has a plain-language status, color, and next action.
4. **Designed for scanning:** short copy, strong labels, roomy sections, and predictable controls.

## Color philosophy

Forest green anchors trust and local stewardship. Clay orange is used sparingly for calls to action and human warmth. Warm sand surfaces keep the interface approachable and reduce the starkness of a typical government portal. Dark ink and muted sage provide the contrast needed for readable labels and status treatments.

## Layout paradigm

A **civic noticeboard** layout: a persistent left rail establishes place and navigation, while the main content unfolds as stacked service bands and editorial cards. Important actions appear in a high-contrast “counter” panel instead of being buried in a centered grid.

## Signature elements

- A small round seal mark with a river-and-leaf motif beside the wordmark.
- A “Today at the barangay” eyebrow for contextual updates.
- Clay-orange action buttons paired with thin outlined cards and compact status pills.

## Interaction philosophy

The prototype always answers the resident's immediate question: “Where am I?”, “What do I need?”, and “What happens after I submit?” Buttons update the view without page reloads, preserve the main navigation, and use a toast for simulated completion feedback. Staff controls update the visible sample request state so the interaction feels real while remaining clearly marked as a prototype.

## Animation

Use short, purposeful transitions only: cards lift 2px on hover, view panels fade in and rise 8px on navigation, and toast messages slide in from the lower right. No looping decorative motion is used because civic service tasks should feel steady and dependable.

## Typography system

Use Plus Jakarta Sans as the primary typeface with a system fallback. Headings use bold, tight display sizing; body copy uses comfortable 1.55 line height; labels use a small uppercase eyebrow treatment with increased letter spacing. Numeric metrics use tabular-looking emphasis through heavier weight rather than decorative numerals.

## Brand essence

A practical digital front desk for Barangay San Isidro residents who need clear next steps without a long queue. **Grounded, helpful, transparent.**

## Brand voice

Headlines are direct and reassuring; CTAs use an active verb plus the outcome.

- “Know what happens next.”
- “Start a clearance request.”

## Wordmark & logo

The mark is a compact circular seal containing a simplified river line and leaf, paired with a two-line wordmark: “SAN ISIDRO” above “BARANGAY HUB.” It is an interface mark rather than an official government seal.

## Signature brand color

San Isidro Forest `#285943` — a deep green that signals community care, public trust, and a place with a living neighborhood identity.
