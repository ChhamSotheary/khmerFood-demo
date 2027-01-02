# KhmerBite – Modern Restaurant & Food Ordering Website

A premium, responsive restaurant and food ordering platform built with React and Vite. Designed as a Junior Frontend Developer portfolio project to demonstrate clean code organization, reusable components, and practical JavaScript skills.

## 🌟 Features

- **Modern Dark Theme** - Professional dark-mode-first design with orange accent colors
- **Responsive Design** - Works seamlessly on desktop (1440px), tablet (768px), and mobile (390px)
- **Hero Section** - Split layout with search, trust indicators, and floating food showcase
- **Food Menu** - Filterable, searchable, and sortable food grid with 12 authentic Cambodian dishes
- **Shopping Cart** - Slide-over drawer with quantity controls, persistent state, and checkout flow
- **Dish Detail Modal** - Full dish details with spice selection, quantity, and special instructions
- **Favorites** - Heart toggle with localStorage persistence
- **Toast Notifications** - Success, error, and info notifications
- **Mobile Navigation** - Hamburger menu with slide-in panel
- **Accessibility** - Semantic HTML, ARIA attributes, keyboard navigation, focus management

## 🛠 Technologies Used

- **React 18** - Component-based UI library
- **Vite** - Fast build tool and dev server
- **Lucide React** - Beautiful, consistent icons
- **CSS3** - Custom properties, Grid, Flexbox, animations
- **Google Fonts** - Plus Jakarta Sans typography

## 📁 Project Structure

```
khmerbite/
├── public/
│   ├── images/
│   │   ├── food/
│   │   │   └── image.png
│   │   └── foods/
│   │       └── 12 product images (jpg)
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── FoodCard.jsx
│   │   ├── FoodMenu.jsx
│   │   ├── CartDrawer.jsx
│   │   ├── DishModal.jsx
│   │   ├── Footer.jsx
│   │   └── Toast.jsx
│   ├── data/
│   │   └── foods.js
│   ├── styles/
│   │   ├── global.css
│   │   ├── navbar.css
│   │   ├── hero.css
│   │   ├── menu.css
│   │   ├── food-card.css
│   │   ├── cart.css
│   │   ├── modal.css
│   │   ├── footer.css
│   │   └── toast.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Navigate to project directory
cd khmerbite

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Main Background | `#0B1120` | Page background |
| Card Background | `#111827` | Cards, surfaces |
| Secondary Surface | `#172033` | Elevated surfaces |
| Border | `#1F2937` | Borders, dividers |
| Primary Orange | `#F97316` | Primary actions, highlights |
| Orange Hover | `#EA580C` | Hover states |
| Secondary Blue | `#38BDF8` | Info, links |
| Success Green | `#10B981` | Success states |
| Main Text | `#F8FAFC` | Primary text |
| Muted Text | `#94A3B8` | Secondary text |

### Typography

- **Font Family**: Plus Jakarta Sans (400, 500, 600, 700, 800)
- **Headings**: Bold (700-800), tight letter-spacing
- **Body**: Regular (400), comfortable line-height
- **UI Elements**: Medium (500-600)

### Spacing & Radius

- **Border Radius**: 8px (sm), 12px (md), 16px (lg)
- **Shadows**: Layered depth with rgba(0,0,0,0.3-0.5)
- **Transitions**: 0.2s ease for all interactive elements

## 📱 Responsive Breakpoints

- **Desktop**: ≥1024px - Full layout, 3-column grid
- **Tablet**: 768-1023px - 2-column grid, compact nav
- **Mobile**: <768px - Single column, hamburger menu, full-width drawer

## ♿ Accessibility Features

- Semantic HTML5 elements (`<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- ARIA labels, roles, and live regions
- Keyboard navigation support (Tab, Enter, Escape)
- Focus management in modals and drawers
- Sufficient color contrast ratios
- Meaningful alt text for all images
- Reduced motion considerations

## 🔧 Customization

### Adding New Dishes

Edit `src/data/foods.js` and add objects to the `foods` array:

```javascript
{
  id: 13,
  name: "New Dish",
  category: "Rice & Noodles",
  price: 6.00,
  rating: 4.7,
  prepTime: "20 min",
  description: "Description here...",
  image: "https://...",
  ingredients: ["Ingredient 1", "Ingredient 2"],
  spiceLevel: "Medium",
  isPopular: false
}
```

### Modifying Colors

Update CSS custom properties in `src/styles/global.css`:

```css
:root {
  --primary: #F97316;
  --bg-main: #0B1120;
  /* ... other variables */
}
```

## 📦 Deployment

The `dist/` folder after `npm run build` can be deployed to any static hosting:

- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting
- AWS S3 + CloudFront

### GitHub Pages

The site is deployed at `https://chhamsotheary.github.io/khmerFood-demo/`.

1. In the repository settings, set Pages Source to `GitHub Actions`.
2. Push to `main`. The workflow runs `npm ci`, `npm run build`, and deploys `dist/`.
3. Vite uses `/khmerFood-demo/` for GitHub Pages and `/` on Vercel. The build writes `dist/404.html` plus `dist/.nojekyll` for SPA fallback and Pages compatibility.

## 📄 License

This project is created for portfolio purposes. Feel free to use as a learning reference.

---

Built with ❤️ as a Junior Frontend Developer portfolio project.