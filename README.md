# S V Global Trading L.L.C. — Trade Catalog Web Application

B2B international commodity trading web application (MVP) for **S V Global Trading L.L.C.**, showcasing wholesale nuts, dried fruits, pulses, rice, cooking oils, chocolates, and local & imported eggs.

**Live Website:** [https://salman5900.github.io/SV-Global-Trading-/](https://salman5900.github.io/SV-Global-Trading-/)

> Domain terminology is documented in [GLOSSARY.md](./GLOSSARY.md).

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router v7 (`react-router-dom`)
- **Motion & Icons:** Motion (`motion/react`) + Lucide React (`lucide-react`)

---

## Pages & Features

- **Home (`/`)**:
  - Editorial split Hero with staggered GPU-accelerated entrance animations and unified gravity-settle harvest imagery.
  - Asymmetric, non-conventional **Product Constellation** displaying all 17 **Product Lines**, led by our top-selling nuts and kernels.
  - Company capability overview and Trade Inquiry call-to-action.
- **Product Catalog (`/products`)**:
  - Category-filterable **Trade Catalog** (`All`, `Kernels & Inshell`, `Seeds`, `Dried Fruits`, `Pulses, Rice & Oil`, `Chocolates`, `Fresh Eggs`) in a uniform responsive grid.
- **Fullscreen Product Dossier (`/products/:slug`)**:
  - Clicking any circular product card expands radially from the click origin into a full-viewport split view with an edge-blended macro photograph on the left, indicative wholesale specifications (`Typical Origins`, `Available Grades`, `Bulk Packaging`, `Shelf Life & Storage`), keyboard navigation (`Esc`, `ArrowLeft`, `ArrowRight`), and a smooth blur-dissolve close transition back to the catalog.
- **About (`/about`)**:
  - Company overview and operational trade pillars.
- **Trade Inquiry (`/contact`)**:
  - Interactive inquiry form with `?product=<slug>` pre-fill support, client-side validation, and direct WhatsApp dispatch.

---

## Product Lines

| Commodity Category | Product Lines |
| --- | --- |
| **Kernels & Inshell** | Almond Kernel, Walnut Kernel, Pistachio Inshell, Cashew Kernel, Roasted Cashew, Pistachio Kernel, Apricot Kernel, Walnut Inshell |
| **Seeds** | Sunflower Seeds, Pumpkin Seeds (China Origin) |
| **Dried Fruits** | Black Raisins, Golden Raisins |
| **Pulses, Rice & Oil** | Pulses, Rice, Cooking Oil |
| **Chocolates** | Chocolates |
| **Fresh Eggs** | Egg Trading (Local UAE & Imported from India, Turkey, Egypt & GCC Countries) |

---

## Design Tokens

| Token | Value | Role |
| --- | --- | --- |
| `--bg-primary` | `#E3D5C0` | Primary creamy-camel canvas |
| `--bg-surface` | `#DAC09B` | Warm biscotti cards, rings, and secondary bands |
| `--text-primary` | `#241B15` | Deep espresso headings and primary copy |
| `--text-muted` | `#6E5846` | Warm cocoa metadata and secondary copy |
| `--accent-primary` | `#C86D2D` | Burnt caramel CTAs and active indicators (`#FAF6F0` ink) |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Deployment (GitHub Pages)

- **Live Website:** [https://salman5900.github.io/SV-Global-Trading-/](https://salman5900.github.io/SV-Global-Trading-/)
- **Repository:** [https://github.com/salman5900/SV-Global-Trading-](https://github.com/salman5900/SV-Global-Trading-.git)

### How Updates Go Live (No `npm run deploy` Needed)

Unlike React projects that install the `gh-pages` npm package locally and require running `npm run deploy` from your machine, this repository uses **GitHub Actions CI/CD** ([.github/workflows/deploy.yml](./.github/workflows/deploy.yml)):

1. Push your changes to `main` (`git add . && git commit -m "..." && git push origin main`).
2. GitHub's servers automatically install dependencies, run `npm run build` (with `base: '/SV-Global-Trading-/'` and `dist/404.html` for SPA routes), and publish `dist/` to the `gh-pages` branch.
3. GitHub Pages serves the updated `gh-pages` branch live within ~1 minute.

## MVP Configuration Notes

- **WhatsApp Testing Line:** All Trade Inquiry WhatsApp links currently route to the testing number configured via `WHATSAPP_TEST_NUMBER` in `src/data/products.ts`. Replace this value and add official contact details to `src/pages/ContactPage.tsx` and `src/components/Footer.tsx` prior to production launch.
- **Product Specifications:** Origins, grading, bulk packaging, and shelf-life values in `src/data/products.ts` are indicative wholesale placeholders for MVP review.

---

## Project Structure

```text
├── GLOSSARY.md
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── assets/
    │   ├── hero/
    │   └── products/
    ├── components/
    │   ├── BrandLogo.tsx
    │   ├── Footer.tsx
    │   ├── HeroSection.tsx
    │   ├── Navbar.tsx
    │   ├── ProductCircleCard.tsx
    │   ├── ProductConstellation.tsx
    │   ├── ProductFullscreenOverlay.tsx
    │   └── Reveal.tsx
    ├── context/
    │   └── ProductModalContext.tsx
    ├── data/
    │   ├── productImages.ts
    │   └── products.ts
    └── pages/
        ├── AboutPage.tsx
        ├── ContactPage.tsx
        ├── HomePage.tsx
        └── ProductsPage.tsx
```
