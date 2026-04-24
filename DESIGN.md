# Design Brief

## Direction

Minimal Clarity — refined, distraction-free interface that prioritizes task management and efficient workflows through crisp typography and functional visual hierarchy.

## Tone

Brutally minimal with functional precision. No decorative elements, animations, or visual noise — every pixel serves task clarity and action visibility.

## Differentiation

Task progress lives in unified visual hierarchy: checkboxes, task counts, and filter controls share the same refined scale without modal dialogs or separate panels.

## Color Palette

| Token              | OKLCH           | Role                         |
| ------------------ | --------------- | ---------------------------- |
| background         | 0.98 0.008 240  | Crisp off-white canvas       |
| foreground         | 0.18 0.015 240  | Text hierarchy, high contrast |
| card               | 1.0 0.004 240   | Task rows, elevated surface  |
| primary            | 0.42 0.14 240   | Checkbox state, focus color  |
| accent             | 0.6 0.15 170    | Filter pills, secondary CTA  |
| muted              | 0.94 0.01 240   | Inactive states, borders     |
| destructive        | 0.55 0.22 25    | Delete action, clear warning |

## Typography

- Display: Space Grotesk — geometric, bold, used for title and section headings
- Body: General Sans — clean, readable, optimized for lists and task labels
- Scale: h1 `text-3xl font-bold tracking-tight`, h2 `text-lg font-semibold`, label `text-sm font-medium`, body `text-base`

## Elevation & Depth

Single layer system: white background (card) sits flush against light blue-grey background with no shadow elevation. Depth created through color contrast and spacing, not visual effects.

## Structural Zones

| Zone      | Background            | Border            | Notes                           |
| --------- | --------------------- | ----------------- | ------------------------------- |
| Header    | muted/20 (soft grey)  | border-b subtle   | Title + task count badges       |
| Content   | background (off-white)| —                 | Task list, spacious layout      |
| Input     | card (white)          | primary on focus  | Add task, always visible        |
| Controls  | background            | —                 | Filter pills (All/Active/Done)  |

## Spacing & Rhythm

16px base unit for sections, 8px for task rows, 4px for micro-spacing. Tasks vertically spaced for scanning; input area anchored with 12px gap from first task.

## Component Patterns

- Buttons: Minimal, text-only or icon-only with hover underline; primary CTA uses deep blue background
- Checkboxes: Custom styled with primary blue, square (no border-radius), 20px × 20px
- Cards: No shadow, subtle border-b on task hover, white background with clear task title and metadata
- Badges: Small, monospace text count; muted background for inactive, primary tint for active state
- Input: Minimal, border-b only on focus (blue), no container background

## Motion

Entrance: Checkbox state toggle uses 200ms fade+scale for visual feedback; no page transitions. Hover: Subtle background color shift on task rows (muted/5), border highlight on primary CTA.

## Constraints

- No gradients or decorative blur effects
- No full-page backgrounds or textures
- Radius fixed at 6px for all elements (0 for checkboxes and inputs)
- Maximum 2–3 interactive colors visible at any time (primary, accent, destructive)
- Dark mode matches light logic with inverted L values, maintains readability
- Responsive: stacked mobile (100vw, 16px padding), grid desktop (max-width 1200px, 24px gutters)

## Signature Detail

Inline task editing with persistent focus state — edit action reveals inline text input without modal, reducing context switching and maintaining workflow continuity.
