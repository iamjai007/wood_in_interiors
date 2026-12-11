# Wood In Interiors

A responsive single-page website and interior project cost calculator for Wood In Interiors. The application presents the company's design and quality standards while helping customers estimate costs for wardrobes, lofts, kitchens, and TV units in real time.

## Features

- Responsive homepage with a premium interior design visual style
- Mobile-friendly navigation
- Interactive 2BHK and 3BHK project calculator
- Live wardrobe, bedroom loft, kitchen, and TV unit estimates
- Sticky quotation summary with itemized square footage and pricing
- Quality promise and materials overview
- Clear calls to action for exploring services and calculating project costs

## Project Calculator

The calculator uses fixed room measurements and rates to provide an instant estimate:

- Bedroom wardrobe: length × 7 ft at ₹899 per sq. ft.
- Bedroom loft: length × 3 ft at ₹599 per sq. ft.
- Kitchen base unit: length × 2.5 ft at ₹1,099 per sq. ft.
- Kitchen middle unit: length × 2 ft at ₹999 per sq. ft.
- Kitchen loft: length × 3 ft at ₹799 per sq. ft.
- TV unit: entered area at the configured project rate

The quotation summary updates automatically when the customer changes an input.

> Estimates are for initial planning and may vary based on the final design, materials, measurements, and project requirements.

## Technology Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Radix UI and shadcn/ui components
- React Router

## Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the local URL shown by Vite, typically `http://localhost:8080`.

### Production Build

```bash
npm run build
```

Preview the production build with:

```bash
npm run preview
```

## Available Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run build:dev` — create a development-mode build
- `npm run lint` — run ESLint
- `npm run preview` — preview the production build locally

## Project Structure

```text
src/
├── components/  # Reusable interface components
├── pages/       # Application pages
├── hooks/       # Custom React hooks
├── lib/         # Shared utilities
└── assets/      # Images and static resources
```

## Lovable

This project was created with [Lovable](https://lovable.dev). Continue editing it in the [Lovable project editor](https://lovable.dev/projects/003bd98e-0a8c-4add-b130-ab50da51ec03).

Changes made in Lovable can be committed to this repository and synchronized back to the Lovable project.
