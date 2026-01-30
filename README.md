# Shagun - Multi-Page Landing Website

A professional, high-converting multi-page landing website for Shagun - a utility products company offering dairy feed, water ionizers, smart switches, and electric scooters with a token rewards program.

## 🚀 Features

- **Multi-Page React Application** - Built with React Router for seamless navigation
- **Responsive Design** - Mobile-first approach, fully responsive across all devices
- **Modern UI** - Tailwind CSS with custom color scheme (emerald green & gold)
- **Animated Components** - Smooth animations and transitions
- **SEO Optimized** - Proper meta tags and semantic HTML

## 📦 Tech Stack

- **React 19** - Modern React with functional components and hooks
- **React Router DOM** - Client-side routing
- **Tailwind CSS 3** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Lucide React** - Beautiful icon library

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx           # Responsive navigation with dropdown
│   ├── Footer.jsx           # Footer with links and contact info
│   ├── ProductCard.jsx      # Reusable product card component
│   ├── FeatureCard.jsx      # Feature display card
│   ├── StatsCounter.jsx     # Animated statistics counter
│   ├── CTAButton.jsx        # Call-to-action button component
│   └── ContactForm.jsx      # Contact form with validation
├── pages/
│   ├── Home.jsx             # Homepage with hero, stats, products
│   ├── Products.jsx         # All products overview
│   ├── ProductMilkish.jsx   # Milkish Herbal Feed details
│   ├── ProductEletrowave.jsx # Eletrowave Ionizer details
│   ├── ProductSmartSwitches.jsx # Smart Switches details
│   ├── ProductVira.jsx      # Vira Electric 2-Wheeler details
│   ├── TokenRewards.jsx     # Token rewards explanation
│   ├── About.jsx            # Company information
│   └── Contact.jsx          # Contact page with form
├── App.jsx                  # Main app with routing
├── main.jsx                 # Entry point
└── index.css                # Global styles with Tailwind
```

## 🎨 Color Scheme

- **Primary Green**: `#047857` (Deep emerald)
- **Gold/Amber**: `#f59e0b` (Warm gold)
- **Slate**: `#334155` (Text and backgrounds)
- **Accents**: Light green `#10b981` and warm amber `#fbbf24`

## 🛠️ Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:5173` (or the port shown in terminal)

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 📄 Pages

### Home Page (`/`)
- Hero section with main value proposition
- Animated statistics counters (10,000+ customers, 5,000+ farmers, 28 states)
- Product grid showcasing all 4 products
- Token rewards teaser with 3-step process
- "Why Choose Shagun" value propositions
- Call-to-action section

### Products Page (`/products`)
- Overview of all 4 product lines
- Detailed product cards with benefits
- CTA to contact team

### Individual Product Pages
- **Milkish** (`/products/milkish`) - Herbal animal feed
- **Eletrowave** (`/products/eletrowave`) - Water ionizer
- **Smart Switches** (`/products/smart-switches`) - IoT switches
- **Vira** (`/products/vira`) - Electric 2-wheeler

Each product page includes:
- Hero section with product image
- Key features and benefits
- Detailed specifications
- Trust indicators (warranties, customer count)
- Strong call-to-action

### Token Rewards Page (`/token-rewards`)
- 3-step process explanation
- Benefits of token system
- Tracking and redemption information
- Call-to-action to start earning

### About Page (`/about`)
- Company vision and mission
- Core values
- Multi-sector commitment
- Impact statistics
- Call-to-action to join community

### Contact Page (`/contact`)
- Contact form with validation
- Contact information cards (email, phone, hours)
- Service coverage information
- Additional CTAs

## 🎯 Key Components

### Navbar
- Sticky header with scroll effect
- Products dropdown menu
- Mobile hamburger menu
- Active link highlighting

### Footer
- 4-column layout (branding, quick links, products, contact)
- Social media icons
- Copyright and legal links

### ProductCard
- Gradient background or image
- Product name and description
- Benefits list
- "Learn More" link with hover effect

### StatsCounter
- Animated number counting
- Intersection Observer for scroll trigger
- Icon support

### ContactForm
- Full validation
- Error states
- Loading animation
- Success message

## 📱 Responsive Design

- **Mobile**: Single column, hamburger menu
- **Tablet** (768px+): 2-column grids, expanded menu
- **Desktop** (1024px+): Full layout, dropdown menus, 4-column grids

## 🎨 Design Features

- Smooth scroll behavior
- Fade-in and slide-up animations
- Hover effects on cards and buttons
- Gradient backgrounds
- Glassmorphism effects
- Micro-animations

## 📸 Images

Product images are stored in `/assets/images/`:
- `hero-section.png`
- `products-overview.png`
- `milkish-product.png`
- `eletrowave-product.png`
- `smart-switches-product.png`
- `vira-product.png`
- `token-rewards.png`
- `why-choose-shagun.png`
- `about-shagun.png`
- `contact-cta.png`

## 🚀 Deployment

The site is ready to deploy to:
- **Vercel** - `vercel deploy`
- **Netlify** - Drag & drop `dist` folder
- **GitHub Pages** - Configure in repository settings

## 📝 Notes

- All components use `.jsx` extension (no TypeScript)
- Tailwind CSS for all styling (no custom CSS files)
- React Router for navigation
- Optimized for performance with lazy loading
- SEO-friendly with proper meta tags

## 🤝 Support

For questions or support:
- Email: info@shagun.co.in
- Phone: 1800-SHAGUN-1
- Hours: Monday-Saturday, 9 AM - 6 PM

---

**Built with ❤️ for Shagun - Real Products. Real Rewards. Real Growth.**
