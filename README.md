# Personal Portfolio Website

Portfolio of Lexer Ivan Ortega, a computer engineering student working across hardware and software. It features the Collaborative Whiteboard and Kusina Pickle Club web apps, plus other software and hardware projects, skills, education and contact links. Professional details follow the resume.

## Tech stack
- **HTML5**: semantic, accessible markup
- **Bootstrap 5.3** (CDN): grid, navbar, buttons, modal
- **CSS**: design tokens and a few custom components in `css/style.css`
- **Vanilla JavaScript**: `js/main.js` (active-section nav, demo video modal, copy-email button)

## Run locally
Open `index.html` in a browser. No build step is needed. An internet connection is needed to load Bootstrap and the web font.

## Structure
```
index.html          Page markup
css/style.css       Design tokens and custom styles
js/main.js          Interactions (active nav, mobile menu, demo video player, copy email)
assets/img/         Portrait and project screenshots
assets/video/       Project demo videos
```

## Editing
- **Email address**: change `data-email` on `#contact-email` in `index.html`. Both contact buttons use it.
- **Featured projects**: copy an `<article class="project">` block in the Portfolio sheet and update the screenshot, text, the "Key features" and "Tech used" boxes, and the links.
- **More projects**: copy a `<div class="info-row">` in the "More projects" list. A button with `data-video` opens that video in the demo player.
- **Intro, skills, education, activities**: each is a `<div class="info-row">` (label in `<dt>`, content in `<dd>`) in the Intro sheet.
