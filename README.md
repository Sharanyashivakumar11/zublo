# Zublo

A modern, premium website showcasing Zublo's services with elegant animations, interactive components, and a sophisticated design system.

## 🎨 Features

### Interactive Components
- **3D Flip Cards**: Three interactive cards (FAST, AFFORDABLE, WHITE-LABEL READY) with smooth CSS transform animations
- **Expandable Blobs**: Five interactive solution cards with organic shapes and expand/collapse animations
- **Work Wall**: Horizontally scrollable gallery showcasing projects with navigation arrows
- **Testimonials Section**: Rotating testimonials with burnt paper edge styling and animated quotation marks

### Design Highlights
- **Premium Typography**: Custom Kamerik 105 font for headings with Editorial New Italic accents
- **Sophisticated Color Palette**: Warm off-white, navy, beige, and accent colors (Electric Orange, Yellow, Pink)
- **Responsive Design**: Mobile-first approach with custom breakpoints and touch-friendly interactions
- **Smooth Animations**: CSS transitions and transforms with reduced motion support for accessibility
- **Textured Backgrounds**: Radial gradients, noise overlays, and paper texture effects

### Pages
- **Intro Page**: Splash screen with rotating words and "Start Building" CTA
- **Explore Page**: Main landing page featuring all interactive components
- **Home Page**: Additional content page (ready for expansion)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Zublo
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Custom CSS** - Advanced animations and effects

## 📁 Project Structure

```
Zublo/
├── public/           # Static assets
├── src/
│   ├── components/   # React components
│   │   ├── ExplorePage.tsx
│   │   ├── IntroPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── WhatWeHelpWithSection.tsx
│   │   ├── ThingsWeveBuiltWall.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── ZubloLogo.tsx
│   ├── App.tsx       # Main app component with routing
│   ├── main.tsx      # Entry point
│   └── index.css     # Global styles and font definitions
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## 🎯 Key Components

### ExplorePage
Main landing page with:
- Bold intro statement with complementary tagline
- Three flip cards with custom colors and animations
- "What We Help With" section with expandable blobs
- "Things We've Built" horizontal scroll gallery
- Testimonials section with burnt paper styling
- Multiple CTAs with smooth hover effects

### WhatWeHelpWithSection
Interactive blob cards arranged in a Z-shape layout:
- Expandable content with smooth animations
- Organic border-radius variations
- Custom color schemes per blob
- Responsive transforms for all screen sizes

### ThingsWeveBuiltWall
Horizontal scrolling work gallery:
- Poster-style tiles with minimal design
- Left/right navigation arrows
- Edge fade gradients
- Scroll snap behavior

### TestimonialsSection
Editorial-style testimonials:
- Burnt paper edge borders with SVG masks
- Rotating testimonials with auto-play
- Animated quotation marks
- Paper texture and aged stains

## 🎨 Design System

### Colors
- **Navy**: `#0F172A` (zublo-navy)
- **Off-white**: `#FAF7F3`
- **Beige**: `#D9C1A5`, `#F5EBE0`
- **Accent Orange**: `#FF5A1F`
- **Accent Yellow**: `#FFD400`
- **Accent Pink**: `#FF3D5A`

### Typography
- **Headings**: Kamerik 105 (custom font)
- **Body**: System fonts with Editorial New Italic for accents
- **Responsive**: Fluid typography using `clamp()`

### Spacing
- Custom breakpoints: `xs: 375px`, `sm: 640px`, `md: 768px`, `lg: 1024px`
- Consistent spacing scale with responsive adjustments
- Touch targets: Minimum 44px for accessibility

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus states on interactive elements
- Reduced motion support via `prefers-reduced-motion`
- Screen reader friendly with `sr-only` utilities

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔧 Configuration

### Tailwind Config
Custom breakpoints and theme extensions in `tailwind.config.js`

### Vite Config
React plugin configuration in `vite.config.ts`

### TypeScript
Strict type checking enabled in `tsconfig.json`

## 📄 License

This project is private and proprietary.

## 👤 Author

Zublo Team

---

Built with ❤️ using React, TypeScript, and Tailwind CSS

