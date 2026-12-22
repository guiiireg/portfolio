# Modern CSS Tokens Skill

## Overview

Learn to create and maintain modern CSS design systems using CSS Custom Properties (variables).

## Topics Covered

### 1. CSS Custom Properties

- Defining variables with `--property-name`
- Referencing variables: `var(--property-name)`
- Cascade layers and specificity control
- Variable inheritance patterns
- Initial values and defaults

### 2. Design Token Systems

```css
/* Colors */
:root {
  --color-primary: #0066ff;
  --color-secondary: #663399;
  --color-neutral-100: #f8f9fa;
}

/* Spacing */
:root {
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 2rem;
}

/* Typography */
:root {
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --font-sans: system-ui, -apple-system, sans-serif;
}
```

### 3. Token Organization

- Naming conventions (BEM-style for classes)
- Logical groupings (colors, spacing, type)
- Light/dark mode support
- High contrast variants

### 4. Tool Integration

- JSON token exports
- Design system documentation
- Automated testing of token consistency
- Migration strategies from CSS variables

## Resources

- MDN: CSS Custom Properties
- Can I Use: CSS Variables Support
- Web.dev: Design Systems
