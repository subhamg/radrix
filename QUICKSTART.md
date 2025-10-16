du# ChainShield - Quick Start Guide

## 🚀 Installation & Setup

### 1. Install Dependencies

Choose your preferred package manager:

```bash
# Using npm
npm install

# Using pnpm (recommended for speed)
pnpm install

# Using yarn
yarn install
```

### 2. Run Development Server

```bash
# Using npm
npm run dev

# Using pnpm
pnpm dev

# Using yarn
yarn dev
```

### 3. Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000)

The app will automatically redirect to the Overview dashboard at `/core/overview`.

## 📁 Project Overview

### Routes

- **Overview** (`/core/overview`) - Dashboard with stats and activity feed
- **Audit** (`/core/audit`) - Event logs with filtering
- **Monitoring** (`/core/monitoring`) - Active monitors management
- **Alerts** (`/core/alerts`) - Alert rules configuration
- **Settings** (`/core/settings`) - Account and preferences

### Key Files

- `app/` - Next.js 15 App Router pages
- `components/ui/` - shadcn/ui primitives (Button, Card, Table, etc.)
- `components/core/` - App shell components (Sidebar, Header, etc.)
- `styles/globals.css` - Tailwind + CSS variables for theming
- `lib/mock-data.ts` - Sample data for dashboard

## 🎨 Customization

### Change Primary Color (Green → Blue)

Edit `styles/globals.css`:

```css
/* In both :root and .dark sections, replace: */
--primary: 142 71% 45%; /* Green */
--primary-foreground: 144 100% 98%;

/* With: */
--primary: 199 89% 48%; /* Blue (Tailwind Sky) */
--primary-foreground: 0 0% 100%;
```

### Add New Dashboard Page

1. Create `app/core/your-page/page.tsx`
2. Add route to `components/core/sidebar.tsx`
3. Use `<PageHeader>` component for consistent layout

## 📦 Production Build

```bash
npm run build
npm run start
```

## 🔧 Available Scripts

- `dev` - Start development server
- `build` - Create production build
- `start` - Start production server
- `lint` - Run ESLint
- `format` - Format with Prettier

## 💡 Tips

- Default theme is **dark mode**
- All UI components are in `components/ui/` and fully customizable
- Mock data is in `lib/mock-data.ts` - replace with real API calls
- Theme toggle is in the header (top right)

## 🐛 Troubleshooting

**Port 3000 already in use?**

```bash
# Use a different port
npm run dev -- -p 3001
```

**TypeScript errors?**

```bash
# Make sure dependencies are installed
npm install
```

**Styling issues?**

```bash
# Rebuild Tailwind
npm run dev
```

---

Ready to build! 🎉
