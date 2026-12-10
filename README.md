# Personal Portfolio Website

Portfolio of Lexer Ivan Ortega, a computer engineering student working across hardware and software. It shows recent projects (robotic arm, resistor calculator, RGB bulb switch), experience, skills and contact links.

## Tech stack
- **HTML5**: semantic, accessible markup
- **Bootstrap 5.3** (CDN): grid, navbar, buttons, modal
- **CSS**: design tokens and a few custom components in `css/style.css`
- **Vanilla JavaScript**: `js/main.js` (Manila clock, active-section nav, demo video modal, copy-email button)

## Run locally
Open `index.html` in a browser. No build step is needed. An internet connection is needed to load Bootstrap and the web font.

## Structure
```
index.html          Page markup
css/style.css       Design tokens and custom styles
js/main.js          Interactions
assets/img/         Portrait and project images
assets/video/       Project demo videos
```

## Editing
- **Email address**: change `data-email` on `#contact-email` in `index.html`. Both contact buttons use it.
- **Projects**: copy an `<article class="project">` block and update the image, `data-video`, text and links.
