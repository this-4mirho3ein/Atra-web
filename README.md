# Atra Solutions - Next.js 16 Application

A modern, server-first Next.js 16 application built with React 19, featuring products and users management with SEO optimization, server-side rendering, and streaming capabilities.

## 🚀 Tech Stack

### Core Framework

- **Next.js 16.1.1** - React framework with App Router
- **React 19.2.3** - UI library with Server Components
- **TypeScript 5** - Type safety

### UI & Styling

- **Tailwind CSS 4** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
   - Dialog, Dropdown Menu, Navigation Menu, Tabs, Switch, Toggle
- **Lucide React** - Icon library
- **Framer Motion** - Animation library
- **next-themes** - Dark mode support

### Utilities

- **clsx** - Conditional className utility
- **tailwind-merge** - Merge Tailwind classes
- **class-variance-authority** - Component variant management

### Development Tools

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks
- **Commitlint** - Commit message linting
- **Commitizen** - Conventional commits

## 📁 Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page with hero section
│   ├── products/          # Products routes
│   │   ├── page.tsx       # Products list page
│   │   └── [slug]/        # Dynamic product detail page
│   └── users/             # Users routes
│       ├── page.tsx       # Users list page
│       └── [id]/          # Dynamic user detail page
│
├── components/             # React components
│   ├── features/          # Feature-specific components
│   │   ├── main/          # Home page components (hero)
│   │   ├── products/      # Product-related components
│   │   └── users/         # User-related components
│   ├── shared/            # Shared/reusable components
│   │   ├── header/        # Navigation header
│   │   ├── container.tsx  # Layout container
│   │   └── pagination.tsx # Pagination component
│   └── ui/                # Base UI components (shadcn/ui)
│
├── lib/                    # Utility libraries
│   ├── metadata/          # SEO metadata configurations
│   ├── pagination.ts       # Pagination utilities
│   └── utils.ts           # General utilities
│
├── services/               # API service layer
│   ├── products.service.ts # Product data fetching
│   └── users.service.ts    # User data fetching
│
└── types/                  # TypeScript type definitions
```

## 🎯 Key Features

### Server-Side Rendering (SSR)

- All pages are Server Components by default
- Component-level data fetching with Suspense boundaries
- Streaming with Skeleton loading states

### SEO Optimization

- Dynamic metadata generation per route
- OpenGraph and Twitter Card support
- Canonical URLs
- Proper robots configuration

### Performance

- Image optimization with Next.js Image
- Code splitting and lazy loading
- Server-side caching with revalidation
- Streaming SSR for faster initial load

### User Experience

- Dark mode support
- Responsive design
- Accessible components (Radix UI)
- Loading states with Skeleton components
- Error boundaries for graceful error handling

## 📦 Main Packages

### Production Dependencies

```json
{
   "next": "16.1.1", // Next.js framework
   "react": "19.2.3", // React library
   "react-dom": "19.2.3", // React DOM
   "@radix-ui/*": "^1.x - ^2.x", // UI primitives
   "lucide-react": "^0.562.0", // Icons
   "next-themes": "^0.4.6", // Theme switching
   "framer-motion": "^12.23.26", // Animations
   "tailwind-merge": "^3.4.0", // Tailwind utilities
   "clsx": "^2.1.1" // Class utilities
}
```

### Development Dependencies

```json
{
   "typescript": "^5", // TypeScript
   "tailwindcss": "^4", // Tailwind CSS
   "eslint": "^9", // Linting
   "prettier": "^3.7.4", // Formatting
   "husky": "^9.1.7", // Git hooks
   "commitlint": "^20.2.0" // Commit linting
}
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Format code
npm run format
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run commit` - Interactive commit with Commitizen

## 🏗️ Architecture

### Data Fetching

- **Server Components**: Fetch data directly in components
- **Service Layer**: Centralized API calls in `services/`
- **Caching**: Next.js fetch caching with revalidation
- **Streaming**: Suspense boundaries for progressive loading

### Component Structure

- **Features**: Domain-specific components (products, users)
- **Shared**: Reusable components (header, container, pagination)
- **UI**: Base components from shadcn/ui pattern

### Routing

- **App Router**: File-based routing with Next.js 16
- **Dynamic Routes**: `[slug]` and `[id]` for dynamic pages
- **Metadata**: Route-specific SEO metadata

## 🔒 Best Practices

- ✅ Server-first architecture
- ✅ TypeScript strict mode
- ✅ Component-level Suspense boundaries
- ✅ SEO-optimized metadata
- ✅ Accessible UI components
- ✅ Error boundaries
- ✅ Loading states with Skeletons
- ✅ Code quality tools (ESLint, Prettier)

## 📄 License

Private project - All rights reserved

---

Built with ❤️ using Next.js 16 and React 19
