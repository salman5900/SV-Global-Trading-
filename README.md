# S V Global Trading L.L.C. — Trade Catalog Web Application

B2B international commodity trading web application (MVP) for **S V Global Trading L.L.C.**, showcasing wholesale nuts, dried fruits, pulses, rice, cooking oils, and chocolates.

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
  - Asymmetric, non-conventional **Product Constellation** displaying all 13 **Product Lines**.
  - Company capability overview and Trade Inquiry call-to-action.
- **Product Catalog (`/products`)**:
  - Category-filterable **Trade Catalog** (`All`, `Kernels & Inshell`, `Dried Fruits`, `Pulses, Rice & Oil`, `Chocolates`) in a uniform responsive grid.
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
| **Kernels & Inshell** | Almond Kernel, Apricot Kernel, Pistachio Kernel, Walnut Kernel, Walnut Inshell, Cashews, Pistachio Inshell |
| **Dried Fruits** | Black Raisins, Red Raisins |
| **Pulses, Rice & Oil** | Pulses, Rice, Cooking Oil |
| **Chocolates** | Chocolates |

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

- **Repository:** `https://github.com/salman5900/SV-Global-Trading-.git`
- **Live URL:** `https://salman5900.github.io/SV-Global-Trading-/`
- Pushing to `main` triggers [.github/workflows/deploy.yml](./.github/workflows/deploy.yml), which builds `dist/` with `base: '/SV-Global-Trading-/'` (and generates `dist/404.html` for React Router SPA routes) and deploys via GitHub Pages Actions.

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
