# Wood In Interiors Showcase

The "Pixel-Perfect" Master Prompt
Context: You are a Senior Frontend Developer and UI/UX Designer. I need you to build a responsive, single-page application for an interior design firm called "Wood In Interiors".

Assets:

Logo: [Upload your image_1372a2.png here]

Reference Style: [Upload the design image I generated for you here]

1. Visual Style & Theme (Strict Adherence):

Color Palette:

Primary: Dark Navy/Charcoal (Backgrounds for header/footer) - Hex: #1f2937

Accent: Warm Wood/Gold (Buttons, Highlights) - Hex: #d97706 or #b45309

Background: Clean White/Off-White for the main content area.

Typography: Modern Sans-Serif (Inter or Roboto). Clean, readable, and professional.

UI Vibe: Premium, trustworthy, "Glassmorphism" effect on the Quote Summary card.

2. Section Breakdown:

A. Header (Navbar):

Logo on the Left ("Wood In Interiors").

Navigation Links: Home, Services, Calculator, Contact.

Mobile-responsive hamburger menu.

B. Hero Section:

Background: High-quality image of a wooden interior living room (use a placeholder image from Unsplash).

Headline: "Crafting Your Dream Space with Wood."

Sub-headline: "We Think Like You."

CTA Button: Large, Gold color, text: "Calculate Your Project Cost".

C. The "Self-Quote" Calculator (The Core Feature):

Layout: Use a Two-Column Layout (Desktop).

Left Column: Input Forms (Clean, spacious inputs).

Right Column: "Sticky" Live Quote Summary (Looks like a digital receipt/invoice).

Step 1: Home Type: Toggle buttons for 2BHK vs 3BHK.

Step 2: Bedroom Inputs:

Ask: "Wardrobe Length (ft)".

Backend Logic: Auto-calculate Wardrobe Area (Length × 7ft height) and Loft Area (Length × 3ft height).

Step 3: Kitchen Inputs:

Ask: "Kitchen Length (ft)".

Backend Logic:

Base Unit Area = Length × 2.5ft.

Middle Unit Area = Length × 2ft.

Loft Area = Length × 3ft.

Step 4: TV Unit: Simple input for Sq Ft area.

D. The "Live Receipt" (Right Column):

This must update in real-time as the user types.

Format: A table showing Item | Sq Ft | Rate | Cost.

Rates (Hardcoded):

Bedroom Loft: ₹599/sft

Bedroom Wardrobe: ₹899/sft

Kitchen Base: ₹1099/sft

Kitchen Middle: ₹999/sft

Kitchen Loft: ₹799/sft

Total: Display a large Grand Total at the bottom of the card.

E. "Quality Promise" Section (Marketing):

Use a dark background with Gold icons/text.

Display these points as a grid of features:

"Branded Plywood (18mm/19mm) Only"

"Fresh Pine Wood & Black Board Doors"

"1mm Designer Laminates (Latest Collection)"

"1.5mm Acrylics (Premium Finish)"

"Expert Mimicry: We recreate designs from Pinterest/Instagram perfectly."

3. Technical Requirements:

Use React and Tailwind CSS.

Ensure the calculator logic is bug-free.

The "Quote Summary" should follow the user as they scroll down the form (position: sticky).

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/003bd98e-0a8c-4add-b130-ab50da51ec03).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
