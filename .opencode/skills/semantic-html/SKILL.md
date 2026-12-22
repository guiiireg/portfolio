# Semantic HTML & Accessibility Skill

## Overview

Semantic HTML is the practice of using HTML elements whose tag names clearly describe the role, meaning, and purpose of the content they contain, for both browsers and humans, rather than relying on generic containers (`<div>`, `<span>`) or deprecated presentational tags (`<big>`, `<font>`).

## 1. Semantic vs. Non-Semantic Elements

### Category Comparison

| Category         | Examples                                                                                                         | Purpose                                                                                                                                                        |
| ---------------- | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Semantic**     | `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`, `<button>`, `<label>`, `<table>` | Clearly communicates the role and meaning of the content to browsers, developers, search engines, and assistive technologies.                                  |
| **Non-Semantic** | `<div>`, `<span>`                                                                                                | General-purpose block (`<div>`) or inline (`<span>`) containers that carry no inherent meaning. Best reserved for purely technical layout or styling wrappers. |

## 2. Why Semantic HTML Matters

### Accessibility & Assistive Technology

- Screen readers build an accessibility tree from the DOM
- Semantic elements expose implicit roles and landmarks (such as banner, navigation, main, and contentinfo)
- Allows users to jump directly to key regions or navigate by heading level
- Native interactive elements (`<button>`, `<a>`, `<label>`) provide keyboard focus and activation behavior out of the box
- Reduces the need for ARIA (ARIA supplements or fixes semantics when HTML is insufficient; it does not replace good HTML)

### Search Engine Optimization (SEO)

- Search engines rely on semantic structure and logical headings (where keywords carry extra weight) to identify, index, and prioritize primary content

### Readability & Maintenance

- Self-describing tags make codebases easier to read, understand, and collaborate on compared to nested `<div>` elements with arbitrary class names

### Automated Testing

- Semantic roles and labels enable resilient, user-centric test queries (e.g., querying by role or label text) that do not break when CSS classes or styling change

## 3. Core Semantic Elements & Landmarks

### Page Landmarks

HTML provides native landmark elements that define major regions of a page: `<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`, `<aside>`, `<search>`, and `<form>`.

| Element         | Description                                                                                                                                                               |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`<header>`**  | Introductory content or navigational aids (implicit banner role at the page level). Can also be used inside an `<article>`. Do not confuse with headings (`<h1>`–`<h6>`). |
| **`<nav>`**     | Significant site or in-page navigation links (implicit navigation role). Typically 1–2 instances per page; add `aria-label` when multiple `<nav>` blocks exist.           |
| **`<main>`**    | Primary content of the document (implicit main role). Must be unique and visible on the page.                                                                             |
| **`<footer>`**  | Footer information such as copyright data or related links (implicit contentinfo role). Can also be used inside an `<article>`.                                           |
| **`<aside>`**   | Tangentially related or sidebar content.                                                                                                                                  |
| **`<section>`** | Thematic grouping of content; should typically begin with a heading (`<h1>`–`<h6>`).                                                                                      |
| **`<article>`** | Independent, self-contained composition (e.g., a blog post or card).                                                                                                      |

### Headings (`<h1>`–`<h6>`)

- Define the structural hierarchy of the page and serve as primary navigation signposts for screen reader users
- Use one `<h1>` for the main topic, followed by `<h2>`, `<h3>`, etc. in logical order without skipping levels
- Never choose heading levels for visual font size, handle typography with CSS

### Interactive Controls, Forms & Media

#### Links vs. Buttons

- **Use `<a href="...">`** to navigate to another page, file, or in-page location. Write descriptive link text (avoid "click here").
- **Use `<button>`** to trigger actions (submitting a form, opening a menu, toggling a dialog).

#### Forms

- Always pair `<input>`, `<select>`, and `<textarea>` with a `<label>` (via matching `for`/`id` attributes or by wrapping the control) so screen readers announce the field and clicking the label focuses it.
- Group related controls (such as radio buttons or checkboxes) with `<fieldset>` and a descriptive `<legend>`.

#### Images & Figures

- Include a descriptive `alt` attribute on `<img>` elements (use `alt=""` for purely decorative images).
- Wrap referenced images, illustrations, or code snippets with `<figure>` and `<figcaption>`.

#### Tables

- Use `<table>` strictly for tabular data, never for page layout.
- Describe the table with `<caption>`, mark header cells with `<th scope="col">` or `<th scope="row">`, and use `<td>` for data cells.

#### Lists & Disclosures

- Use `<ul>` (unordered) or `<ol>` (ordered) with `<li>` items, avoid fake lists built with `<div>` or `<p>`.
- Use `<details>` with `<summary>` for expandable disclosure widgets, and `<dialog>` for modal/non-modal dialogs (ensuring keyboard focus management and ESC dismissal).

#### Inline Text

- Use `<strong>` for strong importance and `<em>` for emphasis rather than purely visual `<b>` and `<i>` tags.
- Other helpful inline semantic tags include `<mark>`, `<time>`, and `<abbr>`.

## 4. Common Mistakes to Avoid

1. **"Div soup"**: Using `<div>` for page structure (`<div id="header">`) or clickable controls (`<div onClick>`) instead of native semantic elements.

2. **Overusing `<section>`**: Replacing every `<div>` with `<section>` without a heading clutters the accessibility tree. Keep `<div>` for pure layout wrappers.

3. **Broken heading hierarchy**: Using multiple `<h1>` elements or skipping heading levels (e.g., jumping from `<h1>` to `<h4>`) for styling.

4. **Misusing links and buttons**: Using `<a href="#">` for JavaScript actions or `<div>/<span>` for navigation.

5. **Unlabeled form fields**: Omitting `<label>` tags, which leaves controls unannounced to screen readers and shrinks clickable target areas.

6. **Missing alt text or improper captions**: Leaving `alt` off `<img>` tags or using `<p>` instead of `<figcaption>` inside `<figure>`.

7. **Conflating semantics with styling**: HTML defines meaning and structure; CSS defines visual appearance.

## 5. Document Foundation & Validation

- Start documents with `<!DOCTYPE html>` and set the language on the root element (`<html lang="en">`).
- Use `<head>` for metadata such as character encoding, a descriptive `<title>`, `<meta name="description">`, stylesheets, and scripts.
- Ensure tags are properly nested and validate your markup regularly (for example, with the W3C HTML Validator).

## Resources

- MDN Web Docs: [HTML Elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Element)
- W3C HTML Specification: https://www.w3.org/TR/html52/
- W3C HTML Validator: https://validator.w3.org/
- WCAG Success Criterion 1.3.1: Info and Relationships
