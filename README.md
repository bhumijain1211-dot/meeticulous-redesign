# Meeticulous redesign assignment

Static site, no build step. Plain HTML, CSS and vanilla JS.

## Pages
- `wall-of-love/` Category 1. Component view at `wall-of-love/#components`.
- `no-show-calculator/` Category 2. Interactive calculator.

## Run locally
Open `index.html`, or run `python3 -m http.server` in this folder.

## Structure
- `styles.css`: design tokens (CSS variables on `:root`, light and dark) then components.
- `app.js`: story data array `S`, card/chip/stat render functions, filter logic, hash routing.
- To add a story, add an object to `S` in `app.js`: `{n, r, t:[themes], q, f (featured), c (compact)}`.

## Components (Wall of Love)
Story card (default, featured, compact, with link), filter chip (default, hover, focus, selected, disabled), button (primary, secondary), stat tile, CTA band.

## Design rationale
**Wall of Love**
1. Found: 16 identical cards, empty one-liners, no roles or numbers, no filter, three equal CTAs.
2. Serves: prospective hosts seeking proof from people like them, and existing hosts who want to review.
3. Changed: featured story, theme filters, compact strip for one-liners, computed stats.
4. Changed: one primary CTA, review moved to a text link.
5. Kept: Meeticulous maroon and Poppins; added dark mode, focus states, 44px targets.

**No-Show Cost Calculator**
1. Found: example numbers look like real results, the key "recoverable" figure is one of four equal cards, the 5% goal is hidden and fixed, no validation, and the CTA ignores the visitor's number.
2. Serves: solo professionals (clinics, coaches, consultants) judging whether no-shows are worth fixing.
3. Changed: yearly loss is the hero, goal rate is editable, example vs your-numbers state, rate presets (10-30%), visible formula, inline validation.
4. Changed: CTA now states the visitor's recoverable amount, with a net-of-Pro-plan note (Rs 1,199/year, 0% commission, from the compare page).
5. Kept: Meeticulous maroon and Poppins; added dark mode, labelled inputs, live result announcements, 44px targets.

## Deploy
GitHub Pages: Settings > Pages > Deploy from branch `main` / root.
