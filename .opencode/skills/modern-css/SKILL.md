# Good CSS: Core Principles & Best Practices

## Overview

CSS (Cascading Style Sheets) controls the visual presentation of HTML documents, colors, typography, spacing, layout, and motion, while HTML defines structure and meaning. Modern CSS is organized into independent modules (such as Selectors, Flexbox, Grid, and Media Queries) that evolve and ship separately.

## 1. Stylesheet Architecture & Loading

### External Stylesheets

Prefer external stylesheets linked in `<head>` rather than embedding `<style>` blocks or scattering inline `style="..."` attributes:

```html
<head>
  <link rel="stylesheet" href="style.css" />
</head>
```

Avoid inline styles, they clutter HTML, cannot use CSS selectors, prevent rule reuse, and make debugging and team maintenance slow.

## 2. The Box Model & box-sizing

### Every Element is a Rectangular Box

Every HTML element renders as a rectangular box composed of content, padding, border, and margin.

### Set `border-box` Globally

By default (`content-box`), width and height apply only to the content area, meaning padding and borders add to the element's total size. Switching to `border-box` makes the declared width and height include padding and border, eliminating most sizing math surprises:

```css
html {
  box-sizing: border-box;
}

*,
*::before,
*::after {
  box-sizing: inherit;
}
```

### Use outline for Visual Inspection

Unlike `border`, `outline` does not take up layout space, making this a safe way to reveal box boundaries without shifting the layout:

```css
* {
  outline: 1px solid rgba(255, 0, 0, 0.3);
}
```

## 3. Cascade, Specificity & Inheritance

### When Multiple Rules Target the Same Element

The browser resolves conflicts using the cascade:

| Selector / Source       | Specificity  | Example                |
| ----------------------- | ------------ | ---------------------- |
| Inline style attribute  | (1, 0, 0, 0) | `style="color: plum;"` |
| ID selector             | (0, 1, 0, 0) | `#coral { ... }`       |
| Class selector          | (0, 0, 1, 0) | `.text { ... }`        |
| Type (element) selector | (0, 0, 0, 1) | `p { ... }`            |

### Source Order

When rules have equal specificity, the rule declared later wins.

### !important

Overrides normal specificity and order, use rarely, as it makes the cascade harder to reason about and debug.

### Inheritance

Inheritable properties pass computed values from parent to child when not explicitly set on the child. Keywords like `inherit` and `unset` can explicitly control inheritance behavior.

## 4. Custom Properties (CSS Variables)

Custom properties (`--*`) allow you to define reusable, semantic values in one place and reference them with `var()`.

### Define Globals on :root

```css
:root {
  --bg: #ffffff;
  --text: #0f172a;
  --surface: #f8fafc;
  --border: #e2e8f0;
  --accent: #2563eb;
}

body {
  background-color: var(--bg);
  color: var(--text);
}
```

### Provide Fallback Values

Pass a fallback as the second argument to `var()` in case a variable is undefined or invalid:

```css
color: var(--my-var, red);
```

### Scope & Limitations

- Custom properties follow the cascade and inherit from parent elements.
- `var()` can only be used inside property values, not for property names, selectors, media queries, or container queries.
- Use `@property` when you need explicit type constraints, an initial-value, or control over `inherits: true | false`.

### Promote Repeated Magic Numbers

Turning repeated spacing or sizing values into variables (e.g., `--card-gap: 1.5rem;`) makes live tuning and theming straightforward.

## 5. Modern Layout: Flexbox & CSS Grid

Choose the right layout tool for the job:

- **Flexbox** arranges items along a single axis (row or column).
- **CSS Grid** handles two-dimensional layouts (rows and columns together).

### Flexbox Essentials

- `flex-direction` establishes the main axis (`row` or `column`).
- Use `justify-content` and `align-items` / `align-content` to align and distribute items. (Note: `justify-items` is ignored in Flexbox.)
- Control item sizing with `flex-grow`, `flex-shrink`, and `flex-basis`.
- Prevent Flexbox Overflow: Flex children default to `min-width: auto`, which can stop them from shrinking below their content size. Set `min-width: 0` on flex children when overflow occurs.

### CSS Grid Essentials

- Define tracks with `grid-template-columns` and `grid-template-rows` using `fr` units, `repeat()`, and `minmax()` (e.g., `grid-template-columns: repeat(3, 1fr);`).
- Use `grid-template-areas` for readable, named layout regions (such as header, main, sidebar, footer).
- Align items inside cells with `justify-items` / `justify-self`.
- Spacing with `gap`: Use `gap` (or `row-gap` / `column-gap`) instead of margins between flex and grid children, it avoids margin collapsing and eliminates first/last-child margin exceptions.

## 6. Responsive Design & Media Queries

### Mobile-First with min-width

Start with base mobile styles and layer complexity upward using `@media (min-width: ...)`:

```css
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
  }
}

@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

(Avoid desktop-first `max-width` overrides, which create more specificity conflicts and are harder to maintain.)

### Fluid Sizing & Stability

- Use `min()`, `max()`, and `clamp()` (e.g., `width: min(800px, 100%);`) to handle fluid widths without extra media queries.
- Pair `aspect-ratio` with `width` and `height` attributes on images to prevent Cumulative Layout Shift (CLS).

### Theme & Feature Queries

- Combine `:root` custom properties with `@media (prefers-color-scheme: dark)` for clean dark mode support.
- Guard newer CSS features with `@supports` (e.g., `@supports (height: 100dvh)`).

## 7. Transitions & Animations

Use CSS transition and `@keyframes` animations for smooth state changes and motion.

### Animation Shorthand

Use the animation shorthand cleanly in standard property order:

```css
animation-name, animation-duration, animation-timing-function, animation-delay,
animation-iteration-count, animation-direction, animation-fill-mode,
animation-play-state
```

## 8. Systematic CSS Debugging

When layout issues occur, follow a repeatable process rather than guessing or adding `!important`:

### Step 1: Make the Invisible Visible

Use `outline` or DevTools box-model/grid overlays (including `::before` / `::after` pseudo-elements) to see true element boundaries.

### Step 2: Isolate the Culprit

Temporarily hide sibling/ancestor elements, binary-search CSS declarations by toggling half off at a time, and inspect the Computed pane to see which rule actually won the cascade.

### Step 3: Test Fixes Live

Edit styles directly in browser DevTools to verify fixes (e.g., `min-width: 0`, `gap`, `min()/clamp()`) before changing source files.

### Step 4: Verify Across Viewports and Browsers

Check widths between breakpoints, rotated phone landscape views, and other rendering engines.

### Step 5: Keep It Fixed

Comment non-obvious workarounds (e.g., `/* min-width: 0, flexbox overflow fix */`), lint with tools like Stylelint, prune dead styles, and keep source maps enabled.

## Common Mistakes to Avoid

1. **Inline Styles**: Using inline styles instead of external stylesheets or classes.
2. **Overusing ID Selectors**: Relying on IDs for styling instead of classes (IDs are for unique identification).
3. **Ignoring box-sizing**: Forgetting to set `box-sizing: border-box` globally, leading to unexpected sizing issues.
4. **Using !important**: Overusing `!important`, which makes the cascade harder to maintain and debug.
5. **Desktop-First Responsive Design**: Building for desktop first with `max-width` media queries instead of mobile-first.
6. **Missing Accessibility**: Forgetting to consider contrast ratios, focus states, and motion preferences in animations.
7. **Ignoring Performance**: Using heavy animations or excessive transitions that impact performance on low-end devices.

## Resources

- MDN Web Docs: [CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
- CSS-Tricks: [A Complete Guide to Box Model](https://css-tricks.com/complete-guide-box-model/)
- Flexbox Froggy: https://flexboxfroggy.com/
- CSS Grid Garden: https://cssgridgarden.com/
- MDN Web Docs: [Flexbox](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox)
- MDN Web Docs: [Grid](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Grids)
- Web.dev: [Make sites responsive](https://web.dev/responsive-web-design-basics/)
