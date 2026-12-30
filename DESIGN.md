# Design: Julian David

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: Index-First, one column
- Theme: Editorial
- Modes: light and dark, following `prefers-color-scheme`; no toggle
- Axes: light/display-condensed/chromatic-green · posture: restrained

## Tokens
`tokens.css` is the source of truth. The roles:
```css
:root {
  --color-paper: oklch(97% 0.007 86);
  --color-paper-2: oklch(94% 0.010 86);
  --color-paper-3: oklch(91% 0.012 84);
  --color-ink: oklch(16% 0.012 280);
  --color-ink-2: oklch(29% 0.011 280);
  --color-muted: oklch(48% 0.010 75);
  --color-rule: oklch(85% 0.009 85);
  --color-rule-2: oklch(64% 0.010 80);
  --color-accent: oklch(49% 0.130 152);
  --color-accent-ink: oklch(98% 0.005 88);
  --color-focus: oklch(52% 0.135 152);
  --font-display: "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif;
  --font-body: "Source Serif 4", ui-serif, Georgia, serif;
  --font-outlier: ui-monospace, SFMono-Regular, Menlo, monospace;
  --radius-card: 0;
  --radius-pill: 0;
  --rule-hair: 1px;
  --rule-heavy: 4px;
  --shadow-card: none;
}
```
Dark mode re-derives the same roles in one `prefers-color-scheme: dark` block in `tokens.css`. Pages use the roles, never a mode-specific colour.

The spacing scale, the type scale, the easings and the durations are the scaffold's and live in `tokens.css`.

## Layout
- One column, `--container: 45rem` (720px, gutters included), on every page. Only interactive tools widen it, through `.tool-frame` (`--container-tool: 72rem`).
- Separators are `--rule-hair`; `--rule-heavy` is only for blockquotes.
- Copy budget: a title and at most one short line per item. Archive rows are a title and a date.

## Controls
- Primary: `--color-ink` fill with `--color-paper` text · `0px` radius · `48px` min-height
- Secondary: transparent fill with `1px` `--color-rule-2` outline · `0px` radius · `48px` min-height

## Motion
- Character: still; state transitions only (`--dur-micro` and `--dur-short` on `--ease-out`); under reduced motion transitions collapse at once.

## Exports
`tokens.css` in this project (`@theme static` for Tailwind v4 utilities plus `:root` scale tokens).
