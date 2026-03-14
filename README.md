# Forma — Minimal Shopping Cart

A premium, minimalist e-commerce application built with React + Vite.

## Tech Stack

- **React 18** — UI library
- **Vite 5** — Lightning-fast build tool
- **CSS Variables** — Design tokens, no CSS framework needed
- **Context API** — Global cart state management
- **localStorage** — Persistent cart via custom `useLocalStorage` hook

## Project Structure

```
shopping-cart-app/
├── public/
│   └── images/          # Static product images (optional)
├── src/
│   ├── components/
│   │   ├── CartIcon.jsx      # Animated bag icon with badge
│   │   ├── CartItem.jsx      # Cart row with qty controls
│   │   ├── CategoryFilter.jsx# Category tabs + sort dropdown
│   │   ├── Icons.jsx         # All inline SVG icons
│   │   ├── Navbar.jsx        # Sticky nav with mobile menu
│   │   ├── ProductCard.jsx   # Product tile with hover effects
│   │   └── SearchBar.jsx     # Search input with clear button
│   ├── context/
│   │   └── CartContext.jsx   # Cart state, actions, totals
│   ├── data/
│   │   └── products.js       # 16 product objects + categories
│   ├── hooks/
│   │   └── useLocalStorage.js# Persist state to localStorage
│   ├── pages/
│   │   ├── Cart.jsx          # Cart page with order summary
│   │   ├── Checkout.jsx      # 3-step checkout flow
│   │   ├── Home.jsx          # Hero + featured products
│   │   ├── OrderSuccess.jsx  # Confetti + confirmation
│   │   └── Products.jsx      # Full grid with filters
│   ├── styles/
│   │   └── global.css        # All styles, variables, animations
│   ├── App.jsx               # Root component + routing
│   └── main.jsx              # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Features

### 🛍️ Product Listing
- 16 curated home décor products
- 4-column responsive grid
- Category filter tabs (All, Living room, Office, Decor, Kitchen, Bath)
- Search by name / category
- Sort by price (asc/desc) or rating
- Skeleton loading states
- Pagination (8 products per page)

### 🛒 Shopping Cart
- Add / remove items
- Increase / decrease quantity
- Auto-calculated subtotal, tax (8%), and shipping
- Free shipping over $500
- Persisted to `localStorage`
- Animated cart badge count

### 💳 Checkout (3 steps)
- **Step 1** — Customer info with validation
- **Step 2** — Payment method (Card / UPI / Cash on Delivery)
- **Step 3** — Review & place order

### 🎉 Order Success
- Confetti animation
- Unique order ID
- Delivery timeline
- Cart auto-cleared

### ✨ UX Details
- Smooth page fade transitions
- Product card hover lift + image zoom
- Skeleton loaders on first paint
- Toast notifications (add to cart, remove)
- Sticky navbar with blur backdrop
- Mobile-responsive layout
- Minimalist Cormorant Garamond + Jost typography

## Design System

All design tokens live in `src/styles/global.css` as CSS variables:

```css
--white:  #ffffff   /* page background  */
--off:    #faf9f7   /* section bg       */
--line:   #e2ddd6   /* borders          */
--text:   #1c1c1c   /* primary text     */
--muted:  #9a9690   /* secondary text   */
--red:    #c0392b   /* prices, accents  */
--green:  #2d6a4f   /* success states   */
```
