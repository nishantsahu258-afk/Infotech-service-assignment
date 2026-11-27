# Infotech Service Assignment — Compliance Landing Page

A responsive landing page for a compliance service for Research Analysts, built in plain **HTML, CSS and JavaScript** from the Figma design provided in `given/`.

## Project structure

```
Infotech-service-assignment/
├── code/                     ← the website
│   ├── index.html            page markup
│   ├── css/style.css         all styles (desktop, tablet, mobile)
│   ├── js/script.js          menu drawer, active nav link, scroll reveal
│   └── assets/images/        images and icons used by the page
└── given/                    assignment material
    ├── FIGMA.fig             design file
    ├── Assets - Images & Icons/
    └── Check website by yourself Guidlines.pdf
```

## How to run

No build step or dependencies are needed.

- **Quick:** open `code/index.html` in a browser.
- **Local server (optional):** from the `code` folder run `npx serve .` or `python -m http.server`, then open the URL it prints.

The page loads the Roboto and Figtree fonts from Google Fonts, so an internet connection is needed for the exact typography.

## Sections

1. **Header:** logo, navigation links and a Contact Us button. On tablet and mobile the links move into a slide-in menu drawer.
2. **Hero:** "Simplifying Compliance for Research Analysts" heading, intro text, checklist, the Get Started and Book a Consultation buttons, and the banner illustration.
3. **Why Compliance Matters:** heading and intro, an illustration, and three feature cards (Regulatory Clarity, Hassle-Free Filings Clarity, Risk Protection).

## Responsive breakpoints

| Layout  | Viewport width | Figma frame |
|---------|----------------|-------------|
| Desktop | 1200px and up  | 1440px      |
| Tablet  | 640px – 1199px | 768px       |
| Mobile  | below 640px    | 375px       |

Font sizes and spacing scale smoothly between breakpoints. They hit the exact Figma values at 1440, 768 and 375px, and the layout never breaks or scrolls sideways in between.

## Interactions

- **Buttons:** solid buttons turn into outline buttons on hover; the outline button turns solid.
- **Cards:** on hover the border and title turn dark blue and a soft shadow appears.
- **Nav links:** turn blue on hover; the active link is highlighted in both the header and the drawer.
- **Menu drawer (tablet/mobile):** opens from the hamburger icon. Closes with the X button, an overlay click, the `Esc` key, or a link click. Keyboard focus stays inside the drawer while it is open.
- **Scroll reveal:** the second section fades in as it scrolls into view. This is turned off when the user's system asks for reduced motion.

## Design reference

| Token        | Value                        |
|--------------|------------------------------|
| Primary      | `#4356D6`                    |
| Primary dark (hover) | `#051AA3`            |
| Soft background | `#FAFBFF`                 |
| Card border  | `#E2E7FF`                    |
| Font         | Roboto (menu drawer: Figtree, "4.8" rating: Inter) |

| Text style   | Desktop | Tablet | Mobile |
|--------------|---------|--------|--------|
| H1           | 64 / 85 | 54 / 75 | 38 / 48 |
| H2           | 48 / 70 | 46 / 60 | 34 / 48 |
| Card title   | 24 / 32 | 24 / 32 | 22 / 32 |
| Body         | 18 / 32 | 18 / 32 | 18 / 32 |

## Testing checklist (from the guidelines PDF)

1. Open the page and press `F12` to open DevTools, then turn on the device toolbar.
2. Choose **Responsive** and check widths **1400, 1280, 768 and 375** against the Figma frames.
3. Drag the viewport width up and down and confirm nothing breaks at any size.

## Browser support

Latest Chrome, Edge, Firefox and Safari.
