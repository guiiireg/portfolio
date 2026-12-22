# Portfolio Website

A semantic HTML-based portfolio website focused on accessibility and clean code practices.

## Features

- **Semantic HTML5** - Uses proper markup elements (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) for better accessibility and SEO
- **Accessibility First** - WCAG-compliant with ARIA attributes, proper heading hierarchy, and focus management
- **Responsive Design** - Mobile-first CSS approach
- **SEO Optimized** - Proper metadata and structured data markup

## Project Structure

```
portfolio/
├── index.html              # Main semantic HTML structure
├── README.md               # This file
├── AGENTS.md               # Agent orchestration guidelines
├── css/
│   └── styles.css          # Main stylesheet
├── js/
│   └── main.js             # JavaScript functionality
└── .gitignore              # Git ignore rules
```

## Getting Started

### Installation

```bash
# Navigate to project directory
cd /home/guiregnael/Projets/portfolio

# Serve locally (optional)
npx http-server -p 8080
```

### Development

Edit the `index.html` file to update content. Modify `css/styles.css` for styling and `js/main.js` for interactivity.

## Semantic HTML Principles Used

- **Landmark Elements**: `<header>`, `<main>`, `<nav>`, `<footer>` create page regions
- **Proper Heading Hierarchy**: Single `<h1>` followed by logical `<h2>`, `<h3>` nesting
- **Meaningful Links**: Descriptive link text, proper `href` attributes
- **Accessible Forms**: Labeled inputs with proper fieldsets and legends
- **Images & Figures**: Proper alt text and figure elements (add when including media)
- **Interactive Elements**: Native `<button>` for actions instead of `div`s

## Accessibility Checklist

- [x] Document has `<!DOCTYPE html>` declaration
- [x] Root element has `lang` attribute set
- [x] Page regions are defined with semantic elements
- [x] Heading hierarchy is logical and sequential
- [x] Interactive elements use semantic controls (`<button>`, `<a>`)
- [x] Form inputs have associated labels
- [x] Focus states are visible for keyboard navigation

## License

MIT
