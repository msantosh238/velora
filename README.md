

```markdown
# TRAILHEAD - Premium Outdoor Gear E-Commerce

A modern, full-featured e-commerce platform for outdoor and trail gear, built with Next.js 15, Zustand, and Tailwind CSS.

## 🚀 Features

- **Modern Tech Stack**: Next.js 15 with App Router, React 19, TypeScript
- **State Management**: Zustand for cart, wishlist, and authentication state with persistence
- **Authentication**: Full auth flow with login, registration, password reset, and protected routes
- **Shopping Cart**: Complete cart functionality with quantity management and order summary
- **Wishlist**: Save and manage favorite products
- **Checkout Flow**: Multi-step checkout with shipping, payment, and order confirmation
- **Order Management**: View order history and detailed order information
- **Responsive Design**: Mobile-first design that works on all devices
- **Product Gallery**: Interactive product images with zoom functionality
- **Mega Menu**: Rich navigation with category dropdowns and promotional content

## 📦 Tech Stack

### Core
- [Next.js 15](https://nextjs.org/) - React framework with App Router
- [React 19](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Zustand](https://zustand-demo.pmnd.rs/) - State management
- [Lucide React](https://lucide.dev/) - Icon library

### Development
- [ESLint](https://eslint.org/) - Code linting
- [Prettier](https://prettier.io/) - Code formatting
- [PostCSS](https://postcss.org/) - CSS processing

## 🏗️ Project Structure

```
trailhead/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   ├── register/
│   │   └── forgot-password/
│   ├── cart/
│   ├── checkout/
│   ├── orders/
│   ├── products/
│   ├── profile/
│   ├── wishlist/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── checkout/
│   ├── ui/
│   └── shared/
├── stores/
│   ├── useAuthStore.ts
│   ├── useCartStore.ts
│   ├── useOrderStore.ts
│   └── useWishlistStore.ts
├── types/
├── utils/
├── data/
├── public/
└── styles/
```

## 🚦 Getting Started

### Prerequisites
- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/trailhead.git
cd trailhead
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint to check for code issues |
| `npm run format` | Formats code using Prettier |

## 🚀 Deployment

### Deploy to Vercel (Recommended)

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Visit [vercel.com](https://vercel.com) and import your repository
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy with a single click!

### Manual Deployment

You can also deploy to any Node.js hosting provider:

1. Build the application:
```bash
npm run build
```

2. Start the production server:
```bash
npm run start
```
