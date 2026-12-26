# SNCC India React Website

A responsive React + Vite frontend concept for the Society of Neurocritical Care (SNCC-India).

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

- `src/components/Navbar.jsx` and `Navbar.css` — responsive navigation and dropdown menus
- `src/components/Footer.jsx` and `Footer.css` — footer
- `src/pages/` — each page has its own JSX and CSS file
- `public/images/` — local logo, hero, team, event and notice images

## Notes

- Original SNCC logo is stored at `public/images/sncc-logo.webp`.
- Dropdown links navigate to independent page components.
- The team portrait crops and event thumbnails are illustrative visual assets cropped from the approved homepage concept image; replace them with official SNCC portraits before production.
- Login and registration buttons point to the existing SNCC website.
- Form submissions are frontend placeholders and need backend/API integration.
- Some submenu destinations are informational page placeholders pending verified official content.
