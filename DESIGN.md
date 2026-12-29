# DESIGN.md

Status: **approved 29 December 2026**. Phases 1 to 4 built.

## 1. Concept: "Shows its working"

Explainable ML takes one answer and opens it up into the parts that pushed it up or down. The site does the same with me.

Everything is drawn from one shape: the **contribution bar**.

- **Solid accent bar, moving right** = pushed up.
- **Hollow outlined bar, moving left** = pushed down.

Direction and fill carry the meaning as well as colour, so it still reads without colour vision. The bar appears in the hero, project previews, the demo, the 404 page, the favicon and the OG image. If an element does not need the motif, it gets plain type and space.

![Hero sketch: dark, light and mobile](docs/hero-sketch.png)

*A rough sketch to test the idea, not the finished hero. Spacing, line breaks and motion will be refined.*

### The hero
- The name "Khairul Izzat" is built from about 1,400 short bars. They slide in from a baseline and settle into the name in about 1.2s.
- The cursor is a question. Around it, the letters open into the bars that make them up; when it leaves, they close again. A fast flick sends a wave through the row.
- Touch: drag across the name. Keyboard: a focusable "Look inside" button plays one sweep.
- Reduced motion: a still name with one area already open.
- The full name is real text above it. The canvas is decoration, hidden from screen readers.

## 2. Colour

One accent. It is a raspberry pink, a nod to the pink that SHAP plots use for "pushes the prediction up", so ML people may recognise it.

| Token | Dark (default) | Contrast on bg | Light | Contrast on bg |
|---|---|---|---|---|
| `bg` | `#0E100F` | | `#F2F4F1` | |
| `surface` | `#171A18` | | `#E6E9E5` | |
| `ink` | `#ECEEEA` | 16.4 | `#141715` | 16.3 |
| `muted` | `#9BA19C` | 7.3 | `#555C57` | 6.2 |
| `line-strong` (controls) | `#69706B` | 3.8 | `#7C847E` | 3.5 |
| `line` (decorative rules) | `#2A2F2C` | | `#CBD0CB` | |
| `accent` | `#FF4F7B` | 6.1 | `#C2114A` | 5.5 |

All text colours pass WCAG AA (4.5) on `bg` and `surface`; control borders pass 3.0. Accent is for meaning and emphasis only, never large fills. No decorative gradients in the interface.

The hero is the one exception: a painted landscape, night in the dark theme and pale morning in the light one. It is original, drawn by `scripts/paint-landscape.py`, and kept dark or pale enough for the text on top. It fades into the page colour before the next section.

## 3. Type

| Role | Face | Use |
|---|---|---|
| Display | **Anybody** (variable width) | Headlines. Condensed by default; the words that matter get *wider*. |
| Text | **Schibsted Grotesk** | Body, buttons |
| Mono | **Martian Mono** | Dates, numbers, chart labels. Not used as decoration above every heading. |

Width is the signature: emphasis comes from the width axis (about 78% to 128%), like a bar growing. No italics for emphasis. All three load through `next/font`, self-hosted and subset.

Sizes: 12, 14, 16, 18, 22, 30, 46, 72, plus the hero. Headlines scale with `clamp()`. Body text is at most 65 characters wide.

## 4. Space and layout

- Spacing: 4, 8, 12, 16, 24, 32, 48, 72, 112, 176.
- 12 columns on desktop, 4 on mobile. Margins 48 / 20. Maximum width 1440.
- Splits are uneven (7/5, 8/4, 3/9) and change by section.
- Square corners (2px on controls), hairline rules, no shadows, no card inside a card.

**Numbers that do something.** Section numbers are now a known AI-template habit. We keep the numbering you asked for, but make it work: open the menu (`Cmd/Ctrl + K`) and press a number to jump there. The numbers appear in the menu and page index, not as a label above each heading.

## 5. Pages

| # | Section | Idea |
|---|---|---|
| | Hero | Name, one line, availability, "See projects", "Email me" |
| 1 | Projects | Full-width index rows, not a card grid. RenalAI gets the most space. Hover or focus previews the project's own small drawing. |
| 2 | Explain a prediction | The Phase 3 demo |
| 3 | About | Past, Current, Future as one line that passes through three points |
| 4 | Experience | Timeline drawn to real scale by month, with education alongside |
| 5 | Skills | Grouped plain lists. No percentage bars: they would be invented numbers. |
| 6 | Contact | Email with a copy button, LinkedIn, GitHub, resume |

Projects come before About because a recruiter has 30 seconds. Contact stays in the header on every page.

**Case studies** (`/projects/renalai`, `/projects/covid-dashboard`, `/projects/ai-assistant-usage`) follow problem, approach, result. Each has its own drawing:
- **RenalAI**: a before/after slider showing the leakage fix. Before: scaling and TF-IDF sit outside cross-validation. After: they sit inside each fold. A diagram only, no invented scores.
- **COVID-19 dashboard**: a grid of filters recombining (state, age group, gender, vaccination status). No figures unless you supply them.
- **AI assistant usage**: a small network with a signal passing back through it.

## 6. Motion

- Motion must explain something or confirm an action. Otherwise it is cut.
- Hover 150ms. Press scale .97 in 100ms. Reveal 450ms. Page change 300ms. Ease-out `cubic-bezier(.2,.8,.2,1)`.
- Lines and bars draw themselves as they scroll into view, using CSS scroll-driven animation. Text is never hidden, and browsers without support show the finished drawing.
- Magnetic pull (up to 6px) on the two main hero buttons only.
- Desktop cursor: a thin vertical baseline over the hero, the leakage slider and the project list. The normal pointer always stays visible, because replacing it hurts usability.
- `prefers-reduced-motion`: still frames, no parallax, instant page changes.

## 7. Technical choices

- Next.js App Router, TypeScript, Tailwind. No animation library: the two spring effects use a small function in `src/lib/spring.ts`, which keeps the first load light.
- **No OGL or three.js.** The sketch shows about 1,400 rectangles, which Canvas 2D can draw. This saves the whole library.
- Canvas starts after first paint, caps pixel ratio at 2, and stops when off screen or when the tab is hidden.
- Pages are static. All text lives in `content.ts`. Missing facts are typed placeholders, so one command can list them.
- Target: Lighthouse 90+ on mobile in all four categories.

## 8. What I took from the references

| Site | Quality to keep | What we do differently |
|---|---|---|
| Filament | One drawing technique, many results | Lines that mean something, no gallery grid |
| illos | Pieces respond to what you do | One art direction, varied by project |
| NES Design | Fast keyboard navigation | No glow, no centred hero |
| Shipbits | Numbers belong to objects (book spines) | Numbers are shortcuts |
| Impeccable | Names the cliches; before/after slider | Slider explains data leakage |
| Outclass | Shows the product working | No pop-up on arrival; it covered the whole page |
| Persimmon Waft | Follows the cursor, reacts to a flick | The name reacts, not a creature |
| Type Garden | The text is the interaction | The name opens instead of growing |
| ThinkUI | Large, confident headlines | Width for emphasis |

## 9. Rules

- No invented facts, metrics, testimonials or logos.
- Encorp Berhad work is described in generic terms only.
- No phone number, street address or CGPA. No real patient data.
- The demo is labelled "synthetic data, not medical advice" next to the result, not in a footnote.

## 10. Known placeholders

Run `npm run placeholders` for the current list.
