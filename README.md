# ChainShield

A modern, secure dashboard for monitoring and auditing smart contracts. Built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **Real-time Overview**: Monitor contract security metrics and system health
- **Audit Logs**: Track and review all contract events and transactions
- **Active Monitoring**: Manage contract monitors with latency tracking
- **Alert Management**: Configure automated alert rules with severity levels
- **Settings**: Manage API keys, team members, and notification preferences

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3 with CSS variables
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Theme**: next-themes (dark mode by default)

## Design System

ChainShield uses a Supabase-inspired design language with:

- **Neutral dark surfaces** with soft contrast
- **Rounded cards** (rounded-2xl) with subtle shadows
- **Primary color**: Supabase green (#3ECF8E) - easily switchable to blue
- **CSS variables** for consistent theming
- **Dark mode by default** with light mode support

### Switching Primary Color

To switch from the default green to Tailwind Sky blue:

1. Open `styles/globals.css`
2. Find the PRIMARY color variables in both `:root` and `.dark` sections
3. Comment out the green values and uncomment the blue alternatives:

```css
/* Green (default) */
/* --primary: 142 71% 45%; */
/* --primary-foreground: 144 100% 98%; */

/* Blue (Tailwind Sky) */
--primary: 199 89% 48%;
--primary-foreground: 0 0% 100%;
```

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, pnpm, or yarn

### Installation

1. Install dependencies:

```bash
npm install
# or
pnpm install
# or
yarn install
```

2. Run the development server:

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

The app will automatically redirect to `/core/overview`.

## Project Structure

```
chainshield/
├── app/
│   ├── layout.tsx          # Root layout with ThemeProvider
│   ├── page.tsx            # Redirects to /core/overview
│   └── core/               # Dashboard routes
│       ├── layout.tsx      # Dashboard shell (Sidebar + Header)
│       ├── overview/       # Dashboard overview page
│       ├── audit/          # Audit logs page
│       ├── monitoring/     # Monitors management
│       ├── alerts/         # Alert rules configuration
│       └── settings/       # Settings with tabs
├── components/
│   ├── ui/                 # shadcn/ui primitives
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── input.tsx
│   │   ├── table.tsx
│   │   └── ...
│   └── core/               # App-level components
│       ├── theme-provider.tsx
│       ├── sidebar.tsx
│       ├── header.tsx
│       ├── theme-toggle.tsx
│       ├── page-header.tsx
│       └── stat-card.tsx
├── lib/
│   ├── utils.ts            # cn() utility for class merging
│   └── mock-data.ts        # Mock data for dashboard
├── styles/
│   └── globals.css         # Tailwind + CSS variables
└── public/                 # Static assets
```

## Available Routes

- `/` → Redirects to `/core/overview`
- `/core/overview` → Dashboard overview with stats and recent activity
- `/core/audit` → Audit logs with filtering
- `/core/monitoring` → Active monitors management
- `/core/alerts` → Alert rules configuration
- `/core/settings` → Settings with tabs (General, API Keys, Team, Notifications)

## Adding New Pages

To add a new dashboard page:

1. Create a new directory under `app/core/`:

```bash
mkdir app/core/new-page
```

2. Add a `page.tsx` file:

```tsx
import { PageHeader } from "@/components/core/page-header";

export default function NewPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="New Page" description="Page description" />
      {/* Your content */}
    </div>
  );
}
```

3. Add the route to the sidebar in `components/core/sidebar.tsx`:

```tsx
const navItems = [
  // ... existing items
  { href: "/core/new-page", label: "New Page", icon: YourIcon },
];
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## UI Components

This project uses shadcn/ui components. All components are located in `components/ui/` and can be customized directly.

Key components included:

- Button, Card, Badge, Input, Label
- Table, Tabs, Switch
- Skeleton (loading states)
- And more...

## Theming

The theme is controlled by CSS variables defined in `styles/globals.css`. Key color tokens:

- `--background` / `--foreground`
- `--card` / `--card-foreground`
- `--primary` / `--primary-foreground`
- `--muted` / `--muted-foreground`
- `--accent` / `--accent-foreground`
- `--success` / `--warning` / `--destructive`
- `--border` / `--input` / `--ring`

All tokens have light and dark mode values.

## Accessibility

- Keyboard navigable sidebar and components
- Focus rings using `--ring` CSS variable
- ARIA labels on interactive elements
- Semantic HTML structure
- Respects `prefers-reduced-motion`

## License

MIT

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
