# ChainShield v2 - Complete Application Context

> **Generated:** October 16, 2025  
> **Purpose:** Comprehensive documentation of the entire ChainShield v2 application for reference and AI context

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Architecture & Project Structure](#architecture--project-structure)
4. [Design System](#design-system)
5. [Pages & Routes](#pages--routes)
6. [Core Components](#core-components)
7. [UI Components Library](#ui-components-library)
8. [Type Definitions](#type-definitions)
9. [Mock Data & State Management](#mock-data--state-management)
10. [Features Deep Dive](#features-deep-dive)
11. [User Flows](#user-flows)
12. [Backend Integration Guide](#backend-integration-guide)
13. [Development Guidelines](#development-guidelines)

---

## Project Overview

**ChainShield** is a modern, secure dashboard for monitoring and auditing smart contracts. It provides real-time security analysis, contract monitoring, alert management, and comprehensive audit reporting for blockchain applications.

### Key Capabilities

- **Smart Contract Auditing**: AI-powered security analysis with detailed vulnerability reports
- **Real-time Monitoring**: 24/7 contract event tracking with configurable monitors
- **Alert Management**: Customizable alert rules with multi-channel notifications
- **Security Scoring**: Comprehensive risk assessment based on multiple metrics
- **Team Collaboration**: Multi-user access with role-based permissions
- **Export & Reporting**: CSV export functionality for audits and logs

### Target Users

- DeFi Developers
- Smart Contract Auditors
- Security Researchers
- Blockchain Development Teams
- DevOps Engineers in Web3

---

## Technology Stack

### Core Framework

- **Next.js 15**: React framework with App Router
- **React 18.3**: UI library with hooks and client components
- **TypeScript 5.6**: Type-safe development

### Styling & UI

- **Tailwind CSS 3.4**: Utility-first CSS framework
- **shadcn/ui**: Radix UI-based component library
- **Lucide React 0.445**: Icon library
- **next-themes 0.3**: Dark/light mode management

### Component Library

- **@radix-ui/react-slot**: Component composition
- **@radix-ui/react-dialog**: Modal dialogs
- **class-variance-authority**: Component variants
- **clsx & tailwind-merge**: Class name utilities

### Data Visualization

- **Recharts 2.10**: Charts and graphs
- **sonner 1.4**: Toast notifications

### Development Tools

- **ESLint**: Code linting with Next.js config
- **Prettier 3.3**: Code formatting
- **PostCSS & Autoprefixer**: CSS processing

### Database Preference

- **TypeORM**: Preferred ORM for database access (per user preference)
- **Note**: Currently using mock data; backend integration pending

---

## Architecture & Project Structure

### Directory Structure

```
chainshield-v2/
├── app/                          # Next.js App Router
│   ├── (landing)/               # Landing page route group
│   │   ├── layout.tsx
│   │   └── page.tsx             # Marketing landing page
│   ├── auth/                    # Authentication routes
│   │   ├── layout.tsx           # Centered auth layout
│   │   ├── login/page.tsx       # Login page
│   │   ├── register/page.tsx    # Registration page
│   │   └── signup/page.tsx      # Signup page (duplicate)
│   ├── core/                    # Main dashboard routes
│   │   ├── layout.tsx           # Dashboard shell (Sidebar + Header)
│   │   ├── overview/page.tsx    # Dashboard overview
│   │   ├── audit/               # Audit section
│   │   │   ├── page.tsx         # Redirects to /run
│   │   │   ├── run/page.tsx     # Run audit form
│   │   │   ├── reports/         # Audit reports
│   │   │   │   ├── page.tsx     # Reports list
│   │   │   │   └── [id]/page.tsx # Single report view
│   │   │   └── logs/            # Event logs
│   │   │       ├── page.tsx     # Logs list
│   │   │       └── [id]/page.tsx # Log details
│   │   ├── monitoring/page.tsx  # Contract monitors
│   │   ├── alerts/page.tsx      # Alert rules
│   │   └── settings/page.tsx    # Settings with tabs
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Root redirect to /core/overview
│
├── components/
│   ├── core/                    # App-specific components
│   │   ├── add-monitor-dialog.tsx
│   │   ├── audit-form.tsx
│   │   ├── audit-report.tsx
│   │   ├── create-alert-dialog.tsx
│   │   ├── header.tsx           # Top navigation bar
│   │   ├── monitor-settings-dialog.tsx
│   │   ├── onboarding-banner.tsx
│   │   ├── page-header.tsx      # Page title component
│   │   ├── security-score-modal.tsx
│   │   ├── sidebar.tsx          # Left navigation
│   │   ├── stat-card.tsx        # Metric display card
│   │   ├── theme-provider.tsx   # next-themes wrapper
│   │   └── theme-toggle.tsx     # Dark/light switcher
│   └── ui/                      # shadcn/ui primitives
│       ├── accordion.tsx
│       ├── alert.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── charts.tsx           # Recharts wrappers
│       ├── checkbox.tsx
│       ├── dialog.tsx
│       ├── dropdown-menu.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── progress.tsx
│       ├── select.tsx
│       ├── sheet.tsx
│       ├── skeleton.tsx
│       ├── switch.tsx
│       ├── table.tsx
│       ├── tabs.tsx
│       └── textarea.tsx
│
├── lib/
│   ├── export-utils.ts          # CSV export utilities
│   ├── mock-data/               # Mock data modules
│   │   ├── auth.ts              # Auth mock functions
│   │   ├── billing.ts           # Billing plans
│   │   └── charts.ts            # Chart data
│   ├── mock-data.ts             # Main mock data
│   ├── types/                   # TypeScript definitions
│   │   ├── alert.ts             # AlertRule interface
│   │   └── monitor.ts           # Monitor interface
│   └── utils.ts                 # cn() utility
│
├── styles/
│   └── globals.css              # Tailwind + CSS variables
│
├── public/                      # Static assets
├── node_modules/                # Dependencies
│
├── components.json              # shadcn/ui config
├── next.config.js               # Next.js configuration
├── next-env.d.ts                # Next.js types
├── package.json                 # Dependencies
├── postcss.config.js            # PostCSS config
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript config
│
└── Documentation/               # Markdown docs
    ├── README.md
    ├── PROJECT_SUMMARY.md
    ├── IMPLEMENTATION_STATUS.md
    ├── QUICKSTART.md
    ├── ALERTS_FEATURE.md
    ├── MONITORING_FEATURE.md
    ├── AUDIT_FEATURE.md
    ├── NAVIGATION_GUIDE.md
    ├── LANDING_PAGE.md
    ├── AUTH_PAGES.md
    └── [other feature docs]
```

---

## Design System

### Color Palette

ChainShield uses a **Supabase-inspired** design language with a modern, neutral dark theme.

#### Primary Color

Currently set to **Tailwind Sky Blue** (`--primary: 199 89% 48%`)

```css
/* Can be switched to Supabase Green */
--primary: 142 71% 45%;
--primary-foreground: 144 100% 98%;
```

#### Core Colors (HSL)

**Light Mode:**

- `--background`: 0 0% 100% (White)
- `--foreground`: 210 20% 10% (Near black)
- `--card`: 0 0% 100%
- `--muted`: 210 16% 96%
- `--border`: 210 16% 90%

**Dark Mode:**

- `--background`: 222 35% 6% (Very dark blue-gray)
- `--foreground`: 210 20% 96% (Near white)
- `--card`: 222 35% 7%
- `--muted`: 220 15% 15%
- `--border`: 220 15% 18%

#### Semantic Colors

- `--destructive`: 0 84% 60% (Red)
- `--success`: 142 71% 45% (Green)
- `--warning`: 38 92% 50% (Orange/Amber)
- `--secondary`: Gray variations
- `--accent`: Card-like backgrounds

### Typography

- **Font Family**: System font stack (default Next.js)
- **Font Sizes**: Tailwind's default scale (text-xs to text-6xl)
- **Font Weights**:
  - Normal: 400
  - Medium: 500
  - Semibold: 600
  - Bold: 700

### Spacing & Layout

- **Border Radius**: `--radius: 0.75rem` (12px)
- **Card Radius**: `rounded-2xl` (16px)
- **Shadows**: Custom `.shadow-soft` utility
- **Spacing Scale**: Tailwind's 4px base scale

### Component Patterns

#### Cards

```tsx
<Card className="shadow-soft">
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>{/* Content */}</CardContent>
</Card>
```

#### Badges

- `variant="default"`: Primary blue
- `variant="secondary"`: Gray
- `variant="destructive"`: Red
- `variant="success"`: Green
- `variant="warning"`: Orange
- `variant="outline"`: Outlined

#### Buttons

- `variant="default"`: Primary
- `variant="outline"`: Outlined
- `variant="ghost"`: Transparent
- `variant="destructive"`: Red

#### Icons

All icons from **Lucide React**:

- Consistent 4x4 sizing (`h-4 w-4`)
- Color matched to text or primary

---

## Pages & Routes

### Public Routes

#### 1. Landing Page (`/`)

**File:** `app/(landing)/page.tsx`

**Purpose:** Marketing page for ChainShield

**Sections:**

- **Hero**: Main value proposition with CTA
- **Problems & Solutions**: DeFi security crisis and how ChainShield solves it
- **Features**: 6 key feature cards with icons
- **Pricing**: 3-tier pricing (Free, Pro, Enterprise)
- **FAQ**: 6 common questions with accordion
- **CTA**: Final call-to-action
- **Footer**: Links and branding

**Key Components:**

- Navigation with scroll links
- Badge components for highlights
- Pricing cards with feature lists
- Accordion for FAQ
- Gradient backgrounds

**Design Notes:**

- Fully responsive
- Smooth scroll navigation
- Dark mode compatible
- Social media icons

---

### Authentication Routes

#### 2. Login Page (`/auth/login`)

**File:** `app/auth/login/page.tsx`

**Features:**

- Email/password form
- Password visibility toggle
- "Forgot password" link
- OAuth options:
  - Google
  - GitHub
  - Wallet Connect (Web3)
- "Sign up" link

**Mock Behavior:**

- Simulates 1-second login delay
- Redirects to `/core/overview` on success

**TODO:** Integrate with Supabase Auth or NextAuth

---

#### 3. Register/Signup Pages (`/auth/register`, `/auth/signup`)

**Files:**

- `app/auth/register/page.tsx`
- `app/auth/signup/page.tsx`

**Features:**

- Full name, email, password, confirm password
- Form validation (matching passwords, min length)
- Mock registration with error handling
- Loader state during registration
- Demo mode indicator

**Mock Behavior:**

- Uses `mockRegister()` from `lib/mock-data/auth.ts`
- Checks for existing user
- Simulates 1-second delay
- Redirects to dashboard on success

**TODO:** Integrate with real authentication backend

---

### Dashboard Routes (Protected)

All routes under `/core/*` share the dashboard layout with sidebar and header.

#### 4. Overview Page (`/core/overview`)

**File:** `app/core/overview/page.tsx`

**Purpose:** Main dashboard with metrics and activity

**Sections:**

1. **Onboarding Banner**
   - Shows for new users
   - Quick action buttons (Run Audit, Create Monitor, Set Up Alerts)
   - Dismissable

2. **Stats Grid** (4 cards)
   - Total Contracts: 247 (+12.5%)
   - Active Monitors: 18 (+3.2%)
   - Critical Alerts: 3 (-8.1%)
   - Security Score: 94.2 (+2.3%) with info icon

3. **Charts** (2 columns)
   - **Alerts Per Day**: Line chart
   - **Issues Distribution**: Pie chart

4. **Recent Activity Table**
   - Timestamp, Contract, Event, Severity, Status
   - Badge color coding

5. **Security Score Modal**
   - Opens when info icon clicked
   - Shows score breakdown:
     - Audit Results (50% weight)
     - Active Monitors (30% weight)
     - Alert Configuration (20% weight)
   - Formula explanation

**State Management:**

- `useState` for modal visibility
- Mock data from `lib/mock-data.ts`

**Interactions:**

- Click "Run New Audit" → `/core/audit/run`
- Click info icon → Opens Security Score Modal
- Dismiss onboarding banner (persists in session)

---

#### 5. Audit Section (`/core/audit/*`)

##### 5a. Run Audit (`/core/audit/run`)

**File:** `app/core/audit/run/page.tsx`

**Purpose:** Submit contracts for security analysis

**Components:**

- **AuditForm**: Input form
  - Contract address (required, validated)
  - Network selection (6 options)
  - Optional source code textarea
  - "Run Audit" and "Clear" buttons
- **AuditReport**: Results display
  - Risk score with progress bar
  - Issues by severity (Critical, High, Medium, Low)
  - Each issue shows:
    - Title with line number badge
    - Description
    - Recommendation box
  - Gas optimization suggestions
  - Best practices findings

**User Flow:**

1. Enter contract address
2. Select network
3. Optionally paste code
4. Click "Run Audit"
5. Loading state (3 seconds)
6. Report appears below form

**Mock Behavior:**

- 3-second simulated audit
- Returns `mockAuditReport` with user's address/network
- All issues are pre-generated

**TODO:** Connect to real audit API

---

##### 5b. Audit Reports (`/core/audit/reports`)

**File:** `app/core/audit/reports/page.tsx`

**Purpose:** View past audit history

**Features:**

- Table of all past audits
- Columns: Date, Contract (name + address), Network, Risk Score, Status, Actions
- Risk score color coding (red/orange/green)
- Status badges (completed/in-progress/failed)
- "Export History" button (CSV)
- "View Report" button per row

**Data:**

- 4 mock past audits from `mockPastAudits`

**Interactions:**

- Click "View Report" → `/core/audit/reports/[id]`
- Click "Export History" → Downloads CSV

---

##### 5c. Audit Report Details (`/core/audit/reports/[id]`)

**File:** `app/core/audit/reports/[id]/page.tsx`

**Purpose:** View specific audit report

**Features:**

- Full audit report display
- Same format as run page results
- Back button to reports list

---

##### 5d. Audit Logs (`/core/audit/logs`)

**File:** `app/core/audit/logs/page.tsx`

**Purpose:** Filter and view contract event logs

**Features:**

1. **Filter Section**
   - Date range (from/to)
   - Status filter
   - "Apply Filters" and "Reset" buttons
   - TODO note for backend integration

2. **Logs Table**
   - Timestamp, Contract, Event, Severity, Status, Actions
   - Severity badges (high/info/warning)
   - Status badges (completed/flagged)
   - "View Details" button per row

3. **Export**
   - "Export Logs CSV" button

**Data:**

- 3 mock logs from `mockAuditLogs`

**Interactions:**

- Click "View Details" → `/core/audit/logs/[id]`
- Click "Export Logs CSV" → Downloads CSV

**TODO:**

- Connect filters to backend API
- Implement pagination

---

##### 5e. Log Details (`/core/audit/logs/[id]`)

**File:** `app/core/audit/logs/[id]/page.tsx`

**Purpose:** View detailed event information

**Features:**

- Full event details
- Transaction hash with copy button
- Contract address, network, event type
- Severity and status badges
- Timestamp and block number
- Transaction details (From, To, Value, Gas)
- Raw JSON payload (toggleable)
- "Export JSON" button
- "Back to Logs" button

**Layout:**

- 2-column grid for details
- Expandable JSON section
- Professional card-based design

---

#### 6. Monitoring Page (`/core/monitoring`)

**File:** `app/core/monitoring/page.tsx`

**Purpose:** Manage contract event monitors

**Sections:**

1. **Page Header**
   - "Export CSV" button
   - "Add Monitor" button

2. **Active Monitors Table**
   - Columns: Monitor Name, Status, Last Run, Latency, Actions
   - Status badges (active/paused in green/gray)
   - Quick pause/resume buttons
   - Settings gear icon

3. **Monitor Stats Cards** (3 cards)
   - Total Monitors
   - Active Monitors
   - Average Latency (calculated)

4. **Empty State**
   - Shows when no monitors exist
   - "Click Add Monitor to create one" message

**Dialogs:**

##### Add Monitor Dialog

**Component:** `components/core/add-monitor-dialog.tsx`

**Fields:**

- Monitor Name (required)
- Contract Address (validated, required)
- Network (select: Ethereum, Polygon, BSC, Arbitrum, Optimism)
- Event Type (select: Transfer, Withdraw, Proposal, Custom)
- Threshold (optional, e.g., "> 100 ETH")
- Check Interval (seconds, min 60, required)

**On Submit:**

- Creates monitor with:
  - Unique ID (timestamp)
  - Status: "active"
  - Last Run: "just now"
  - Latency: Random 100-300ms
  - Notifications: Email enabled by default

##### Monitor Settings Dialog

**Component:** `components/core/monitor-settings-dialog.tsx`

**Sections:**

1. **Info Display** (read-only)
   - Last Run
   - Current Latency (badge)
   - Contract Address (truncated)
   - Network (badge)

2. **Editable Fields**
   - Monitor Name
   - Threshold
   - Check Interval

3. **Status Toggle**
   - Switch: Active ↔ Paused

4. **Notifications** (checkboxes)
   - Email
   - Slack
   - Webhook

5. **Actions**
   - "Delete Monitor" (red, left-aligned)
   - "Save Changes" (primary)
   - "Cancel" (outline)

**Behavior:**

- Delete shows confirmation dialog
- Save updates monitor in state
- Cancel discards changes

**State Management:**

```typescript
const [monitors, setMonitors] = useState<Monitor[]>(initialMonitors);
const [addDialogOpen, setAddDialogOpen] = useState(false);
const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
const [selectedMonitor, setSelectedMonitor] = useState<Monitor | null>(null);
```

**Data:**

- 3 initial mock monitors
- Local state persists during session only

**TODO:** Connect to backend API for persistence

---

#### 7. Alerts Page (`/core/alerts`)

**File:** `app/core/alerts/page.tsx`

**Purpose:** Configure automated alert notifications

**Sections:**

1. **Page Header**
   - "Create Rule" button

2. **Alert Rules Table**
   - Columns: Rule Name, Severity, Conditions, Enabled, Actions
   - Rule name shows delivery channel badges below
   - Severity color-coded badges (critical=red, high=orange, medium=yellow, low=gray)
   - Conditions show type + threshold
   - Enabled toggle switch
   - Edit (pencil) and Delete (trash) buttons

3. **Alert Stats Cards** (3 cards)
   - Total Rules
   - Active Rules (enabled count)
   - Alerts (24h) - fixed at 7

4. **Recent Alerts**
   - 3 mock alert cards with:
     - Severity badge
     - Title and description
     - Timestamp
   - TODO note for backend integration

**Dialog: Create/Edit Alert Rule**

**Component:** `components/core/create-alert-dialog.tsx`

**Fields:**

- Rule Name (required)
- Severity (select: Critical, High, Medium, Low)
- Condition Type (select: Large Withdrawal, Failed Transactions, Contract Pause, Custom)
- Condition Threshold (dynamic placeholder, required)
- Delivery Channels (checkboxes):
  - Email
  - Slack
  - Telegram
  - Webhook

**Dynamic Placeholders:**

- Large Withdrawal → "e.g. > 100 ETH"
- Failed Transactions → "e.g. > 10 tx in 5min"
- Contract Pause → "Paused = true"
- Custom → "Enter custom condition"

**Dual Mode:**

- **Create**: Empty form, title "Create Alert Rule"
- **Edit**: Pre-filled form, title "Edit Alert Rule"

**Validation:**

- At least one delivery channel must be checked
- All fields required except description

**On Submit:**

- Create: Adds new rule with unique ID, enabled by default
- Edit: Updates existing rule in state

**State Management:**

```typescript
const [alertRules, setAlertRules] = useState<AlertRule[]>(initialAlertRules);
const [dialogOpen, setDialogOpen] = useState(false);
const [editingRule, setEditingRule] = useState<AlertRule | null>(null);
```

**Data:**

- 3 initial mock alert rules
- Local state only (no persistence)

**TODO:** Connect to backend API, WebSocket for live alerts

---

#### 8. Settings Page (`/core/settings`)

**File:** `app/core/settings/page.tsx`

**Purpose:** Manage account, API keys, team, notifications, and billing

**Features:**

- URL-based tab navigation (`?tab=general`)
- 5 tabs with different content

**Tab Structure:**

##### General Tab

**Fields:**

- Organization Name
- Email
- Webhook URL
- Email Notifications (toggle)
- Two-Factor Authentication (toggle)
- "Save Changes" button

##### API Keys Tab

**Features:**

- "Generate Key" button in header
- List of API keys (2 mock keys)
- Each key shows:
  - Name
  - Key value (show/hide toggle)
  - Copy button
  - Created date
  - Delete button

**TODO:** Add "Last Used" and "Calls Made" columns

##### Team Tab

**Features:**

- "Invite Member" button in header
- List of team members (3 mock members)
- Each member shows:
  - Email
  - Role (Admin/Developer/Viewer)
  - Joined date
  - "Manage" button

**TODO:** Add invite form, role change dropdown

##### Notifications Tab

**Fields:**

- Email Notifications (toggle)
- Slack Integration (toggle)
- Telegram Notifications (toggle)
- Webhook URL (input)
- "Save Preferences" button

**TODO:** Add "Test Notification" button

##### Billing Tab

**Features:**

- 3 pricing plan cards (Free, Pro, Enterprise)
- Each card shows:
  - Plan name
  - Price (per month)
  - Feature list with checkmarks
  - "Upgrade" or "Current Plan" button
- Current plan highlighted with badge
- Pro plan marked as "Popular"

**Data:**

- Mock plans from `lib/mock-data/billing.ts`
- `mockCurrentPlan = "pro"`

**Design:**

- Pro plan has border-primary
- Current plan shows success badge
- Responsive grid layout

---

## Core Components

### Layout Components

#### Sidebar (`components/core/sidebar.tsx`)

**Purpose:** Left navigation menu

**Structure:**

- Logo and branding
- 5 main nav items:
  1. Overview
  2. Audit (with sub-items)
     - Run Audit
     - Reports
     - Logs
  3. Monitoring
  4. Alerts
  5. Settings
- Documentation link
- Copyright footer

**Features:**

- Active route highlighting
- Expandable sub-menu for Audit
- Responsive (hidden on mobile)
- Icons from Lucide React

**Styling:**

- Fixed width: 240px (`w-60`)
- Border right
- Card background (`bg-card/50`)

---

#### Header (`components/core/header.tsx`)

**Purpose:** Top navigation bar

**Structure:**

- Mobile menu button (md:hidden)
- Breadcrumb text
- Right section:
  - Theme toggle
  - User dropdown menu

**User Dropdown Items:**

- Profile → `/core/settings?tab=general`
- API Keys → `/core/settings?tab=api`
- Team → `/core/settings?tab=team`
- Notifications → `/core/settings?tab=notifications`
- Billing → `/core/settings?tab=billing`
- Logout (TODO: implement)

**Features:**

- Sticky positioning
- Backdrop blur
- Keyboard accessible

---

#### PageHeader (`components/core/page-header.tsx`)

**Props:**

```typescript
interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}
```

**Usage:**

```tsx
<PageHeader
  title="Overview"
  description="Monitor your contract security"
  actions={<Button>Action</Button>}
/>
```

**Styling:**

- Flexbox layout
- Title: text-2xl font-bold
- Description: text-sm text-muted-foreground
- Actions aligned right

---

### Dialog Components

All dialogs use `@radix-ui/react-dialog` primitives:

1. **AddMonitorDialog** - Create new monitors
2. **MonitorSettingsDialog** - Edit/delete monitors
3. **CreateAlertDialog** - Create/edit alert rules
4. **SecurityScoreModal** - Security score breakdown

**Common Patterns:**

- `open` prop for visibility
- `onOpenChange` callback
- `onSave`/`onAdd` callbacks for data
- Form validation
- Loading states
- Cancel/close handling

---

### Display Components

#### StatCard (`components/core/stat-card.tsx`)

**Props:**

```typescript
interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down";
  icon?: LucideIcon;
}
```

**Features:**

- Card with shadow
- Large value text
- Change indicator with color (green up, red down)
- Optional icon
- Responsive sizing

---

#### OnboardingBanner (`components/core/onboarding-banner.tsx`)

**Purpose:** Welcome banner for new users

**Features:**

- Dismissable (X button)
- 3 quick action buttons
- Primary-tinted background
- Session-based dismissal (no persistence)

---

#### SecurityScoreModal (`components/core/security-score-modal.tsx`)

**Props:**

```typescript
interface SecurityScoreModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  score: number;
}
```

**Content:**

- Overall score display (large)
- 3 component scores with progress bars:
  - Audit Results (50% weight)
  - Active Monitors (30% weight)
  - Alert Configuration (20% weight)
- Formula explanation
- Icons for each category

---

### Form Components

#### AuditForm (`components/core/audit-form.tsx`)

**Props:**

```typescript
interface AuditFormProps {
  onSubmit: (data: { address: string; code?: string; network: string }) => void;
  isLoading?: boolean;
}
```

**Features:**

- Contract address input with validation (0x + 40 hex chars)
- Network select (6 options)
- Optional code textarea
- Loading state with spinner
- Clear button
- HTML5 validation

---

#### AuditReport (`components/core/audit-report.tsx`)

**Props:**

```typescript
interface AuditReportProps {
  data?: AuditReportData;
  isLoading?: boolean;
}
```

**Features:**

- Risk score with colored progress bar
- Issue cards by severity
- Gas optimization section
- Best practices section
- Loading skeleton state
- Empty state handling

---

### Theme Components

#### ThemeProvider (`components/core/theme-provider.tsx`)

**Purpose:** Wraps app with `next-themes` provider

**Config:**

- `attribute="class"` for dark mode
- `defaultTheme="dark"` (dark by default)
- `enableSystem={true}` (respects OS preference)
- `disableTransitionOnChange={false}` (smooth transitions)

---

#### ThemeToggle (`components/core/theme-toggle.tsx`)

**Purpose:** Dark/light mode switcher button

**Features:**

- Sun icon (light mode)
- Moon icon (dark mode)
- Smooth rotation animation
- Dropdown menu with 3 options:
  - Light
  - Dark
  - System

---

## UI Components Library

All UI components are from **shadcn/ui**, fully customizable and owned by the project.

### Button (`components/ui/button.tsx`)

**Variants:**

- `default`: Primary blue
- `destructive`: Red
- `outline`: Outlined
- `secondary`: Gray
- `ghost`: Transparent
- `link`: Text link style

**Sizes:**

- `default`: Normal
- `sm`: Small
- `lg`: Large
- `icon`: Square icon button

---

### Card (`components/ui/card.tsx`)

**Sub-components:**

- `Card`: Container
- `CardHeader`: Top section
- `CardTitle`: Title
- `CardDescription`: Subtitle
- `CardContent`: Body
- `CardFooter`: Bottom actions

**Styling:**

- Rounded-lg
- Border
- Background
- Padding

---

### Badge (`components/ui/badge.tsx`)

**Variants:**

- `default`: Primary
- `secondary`: Gray
- `destructive`: Red
- `success`: Green
- `warning`: Orange
- `outline`: Outlined

---

### Table (`components/ui/table.tsx`)

**Sub-components:**

- `Table`: Container
- `TableHeader`: Header row
- `TableBody`: Body rows
- `TableRow`: Single row
- `TableHead`: Header cell
- `TableCell`: Data cell

**Styling:**

- Bordered
- Hover effects
- Striped rows option
- Responsive

---

### Dialog (`components/ui/dialog.tsx`)

**Sub-components:**

- `Dialog`: Root
- `DialogTrigger`: Open button
- `DialogContent`: Modal content
- `DialogHeader`: Modal header
- `DialogTitle`: Modal title
- `DialogDescription`: Modal subtitle
- `DialogFooter`: Modal actions

**Features:**

- Backdrop
- Focus trap
- Escape to close
- Click outside to close
- Smooth animations

---

### Form Inputs

#### Input (`components/ui/input.tsx`)

**Types:**

- `text`, `email`, `password`, `number`, `date`, etc.
- HTML5 validation support
- Disabled state
- Error state

#### Label (`components/ui/label.tsx`)

**Features:**

- Associated with input via `htmlFor`
- Required indicator support (`*`)

#### Textarea (`components/ui/textarea.tsx`)

**Features:**

- Multi-line text input
- Resizable
- Min/max height

#### Select (`components/ui/select.tsx`)

**Features:**

- Native select element
- Custom styling
- Dropdown arrow icon

#### Checkbox (`components/ui/checkbox.tsx`)

**Features:**

- Checked/unchecked state
- Indeterminate state
- Label support
- Keyboard accessible

#### Switch (`components/ui/switch.tsx`)

**Features:**

- Toggle on/off
- Animated transition
- Accessible (role="switch")

---

### Feedback Components

#### Alert (`components/ui/alert.tsx`)

**Variants:**

- `default`: Blue/neutral
- `destructive`: Red
- `success`: Green
- `warning`: Orange

**Sub-components:**

- `Alert`: Container
- `AlertTitle`: Title
- `AlertDescription`: Body text

---

#### Progress (`components/ui/progress.tsx`)

**Features:**

- Linear progress bar
- Percentage value (0-100)
- Customizable color via CSS

---

#### Skeleton (`components/ui/skeleton.tsx`)

**Purpose:** Loading placeholder

**Features:**

- Pulsing animation
- Flexible sizing
- Used in loading states

---

### Navigation Components

#### Tabs (`components/ui/tabs.tsx`)

**Sub-components:**

- `Tabs`: Root
- `TabsList`: Tab buttons container
- `TabsTrigger`: Individual tab button
- `TabsContent`: Tab panel

**Features:**

- Keyboard navigation (Arrow keys)
- Active state styling
- Smooth transitions

---

#### Dropdown Menu (`components/ui/dropdown-menu.tsx`)

**Sub-components:**

- `DropdownMenu`: Root
- `DropdownMenuTrigger`: Button
- `DropdownMenuContent`: Popover
- `DropdownMenuItem`: Menu item
- `DropdownMenuLabel`: Section label
- `DropdownMenuSeparator`: Divider

**Features:**

- Keyboard navigation
- Click outside to close
- Position: end/start/top/bottom

---

#### Accordion (`components/ui/accordion.tsx`)

**Sub-components:**

- `Accordion`: Root (`type="single"` or `"multiple"`)
- `AccordionItem`: Single item
- `AccordionTrigger`: Header button
- `AccordionContent`: Collapsible body

**Features:**

- Smooth expand/collapse
- Chevron rotation
- Single or multiple open items

---

### Chart Components (`components/ui/charts.tsx`)

#### LineChart

**Props:**

```typescript
interface LineChartProps {
  data: Array<Record<string, any>>;
  xKey: string;
  yKey: string;
  color?: string;
}
```

**Features:**

- Based on Recharts
- Responsive
- Tooltip
- Grid lines

---

#### PieChart

**Props:**

```typescript
interface PieChartProps {
  data: Array<{ name: string; value: number }>;
}
```

**Features:**

- Based on Recharts
- Responsive
- Tooltip
- Legend
- Custom colors

---

## Type Definitions

### Monitor Interface (`lib/types/monitor.ts`)

```typescript
interface Monitor {
  id: string;
  name: string;
  address: string; // Ethereum address
  network: "ethereum" | "polygon" | "bsc" | "arbitrum" | "optimism";
  eventType: "transfer" | "withdraw" | "proposal" | "custom";
  threshold: string; // e.g., "> 100 ETH"
  interval: number; // seconds
  status: "active" | "paused";
  lastRun: string; // human-readable, e.g., "2 minutes ago"
  latency: string; // e.g., "145ms"
  notifications: {
    email: boolean;
    slack: boolean;
    webhook: boolean;
  };
}

const NETWORKS = [
  { value: "ethereum", label: "Ethereum" },
  { value: "polygon", label: "Polygon" },
  { value: "bsc", label: "Binance Smart Chain" },
  { value: "arbitrum", label: "Arbitrum" },
  { value: "optimism", label: "Optimism" },
] as const;

const EVENT_TYPES = [
  { value: "transfer", label: "Transfer" },
  { value: "withdraw", label: "Withdraw" },
  { value: "proposal", label: "Proposal" },
  { value: "custom", label: "Custom Event" },
] as const;
```

---

### Alert Rule Interface (`lib/types/alert.ts`)

```typescript
interface AlertRule {
  id: string;
  name: string;
  severity: "critical" | "high" | "medium" | "low";
  conditionType: "large-withdrawal" | "failed-transactions" | "contract-pause" | "custom";
  conditionThreshold: string; // e.g., "Amount > 100 ETH"
  enabled: boolean;
  deliveryChannels: {
    email: boolean;
    slack: boolean;
    telegram: boolean;
    webhook: boolean;
  };
}

const SEVERITY_OPTIONS = [
  { value: "critical", label: "Critical" },
  { value: "high", label: "High" },
  { value: "medium", label: "Medium" },
  { value: "low", label: "Low" },
] as const;

const CONDITION_TYPES = [
  { value: "large-withdrawal", label: "Large Withdrawal" },
  { value: "failed-transactions", label: "Failed Transactions" },
  { value: "contract-pause", label: "Contract Pause" },
  { value: "custom", label: "Custom Condition" },
] as const;

// Helper functions
function getSeverityVariant(severity: AlertRule["severity"]) {
  switch (severity) {
    case "critical":
      return "destructive" as const;
    case "high":
      return "warning" as const;
    case "medium":
      return "warning" as const;
    case "low":
      return "secondary" as const;
  }
}

function formatConditionType(type: AlertRule["conditionType"]): string {
  return CONDITION_TYPES.find((c) => c.value === type)?.label || type;
}
```

---

### Audit Report Data

```typescript
interface Issue {
  id: string;
  title: string;
  description: string;
  line?: number;
  recommendation: string;
}

interface AuditReportData {
  contractAddress: string;
  network: string;
  timestamp: string;
  riskScore: number; // 0-100
  totalIssues: number;
  issues: {
    critical: Issue[];
    high: Issue[];
    medium: Issue[];
    low: Issue[];
  };
  gasOptimization?: {
    score: number; // 0-100
    suggestions: string[];
  };
  bestPractices?: {
    score: number; // 0-100
    findings: string[];
  };
}
```

---

### Other Types

```typescript
// Stat Card
interface Stat {
  id: string;
  title: string;
  value: string | number;
  change: string; // e.g., "+12.5%"
  trend: "up" | "down";
}

// Audit Log
interface AuditLog {
  id: string;
  timestamp: string;
  contract: string;
  event: string;
  severity: "info" | "high" | "medium" | "low";
  status: "completed" | "flagged" | "pending";
}

// Past Audit
interface PastAudit {
  id: string;
  date: string;
  contractName: string;
  contractAddress: string;
  network: string;
  riskScore: number;
  status: "completed" | "in-progress" | "failed";
}

// Billing Plan
interface BillingPlan {
  id: string;
  name: string;
  price: number;
  interval: "month" | "year";
  features: string[];
  highlighted: boolean;
}
```

---

## Mock Data & State Management

### Mock Data Files

#### `lib/mock-data.ts`

**Exports:**

- `mockStats`: 4 dashboard stat cards
- `mockAuditLogs`: 3 event logs
- `mockMonitors`: 3 contract monitors
- `mockAlertRules`: 3 alert rules
- `mockPastAudits`: 4 historical audits
- `mockAuditReport`: Full audit report with issues

---

#### `lib/mock-data/auth.ts`

**Functions:**

- `mockRegister(email, password, name)`: Simulates user registration
- `mockLogin(email, password)`: Simulates user login

**Mock Users:**

```typescript
const mockUsers = [
  { email: "admin@chainshield.io", name: "Admin User" },
  { email: "dev@chainshield.io", name: "Dev User" },
];
```

---

#### `lib/mock-data/billing.ts`

**Exports:**

- `mockPlans`: 3 pricing tiers (Free, Pro, Enterprise)
- `mockCurrentPlan`: "pro"

---

#### `lib/mock-data/charts.ts`

**Exports:**

- `mockAlertsPerDay`: Line chart data (7 days)
- `mockIssuesDistribution`: Pie chart data (4 categories)

---

### State Management Patterns

All pages use **local component state** with React hooks:

```typescript
// Example: Monitoring Page
const [monitors, setMonitors] = useState<Monitor[]>(initialMonitors);
const [addDialogOpen, setAddDialogOpen] = useState(false);
const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
const [selectedMonitor, setSelectedMonitor] = useState<Monitor | null>(null);
```

**CRUD Operations:**

```typescript
// Create
const handleAddMonitor = (newMonitor: Omit<Monitor, "id">) => {
  const monitor: Monitor = {
    ...newMonitor,
    id: Date.now().toString(),
  };
  setMonitors([...monitors, monitor]);
};

// Read
// (monitors state is read directly)

// Update
const handleSaveMonitor = (updatedMonitor: Monitor) => {
  setMonitors(monitors.map((m) => (m.id === updatedMonitor.id ? updatedMonitor : m)));
};

// Delete
const handleDeleteMonitor = (monitorId: string) => {
  setMonitors(monitors.filter((m) => m.id !== monitorId));
};
```

**No Global State:**

- No Redux, Zustand, or Context API
- Each page manages its own state
- Data does NOT persist between sessions
- No localStorage or sessionStorage (except theme)

**TODO:** Integrate with backend API for persistence

---

## Features Deep Dive

### 1. Audit Feature

**Purpose:** Analyze smart contracts for security vulnerabilities

**Key Components:**

- `AuditForm`: Input form with validation
- `AuditReport`: Results display with color-coded severity

**Workflow:**

1. User enters contract address and selects network
2. Optionally pastes source code
3. Clicks "Run Audit"
4. 3-second loading state (simulated)
5. Report displays below form with:
   - Risk score (0-100) with color-coded progress bar
   - Issues by severity (critical, high, medium, low)
   - Gas optimization suggestions
   - Best practices findings

**Risk Score Calculation:**

- 0-39: Low Risk (green)
- 40-69: Medium Risk (orange)
- 70-100: Critical Risk (red)

**Mock Audit Data:**

- 1 Critical issue (Reentrancy)
- 2 High issues (Unchecked call, Integer overflow)
- 2 Medium issues (Missing events, Centralization)
- 3 Low issues (Input validation, Gas optimization, Compiler version)

**Future Enhancements:**

- Real-time progress updates via WebSocket
- PDF/CSV export
- Comparison view for multiple audits
- Scheduled audits
- GitHub/GitLab integration

---

### 2. Monitoring Feature

**Purpose:** Track contract events in real-time

**Key Components:**

- `AddMonitorDialog`: Create monitors
- `MonitorSettingsDialog`: Edit/delete monitors

**Workflow:**

**Creating a Monitor:**

1. Click "Add Monitor"
2. Enter details:
   - Name
   - Contract address (validated)
   - Network
   - Event type
   - Threshold (optional)
   - Check interval
3. Monitor created with "active" status
4. Appears in table immediately

**Editing a Monitor:**

1. Click gear icon on monitor row
2. Settings dialog opens
3. Modify fields, toggle status, or change notifications
4. Click "Save Changes"
5. Monitor updates in table

**Pausing/Resuming:**

- Quick toggle: Click play/pause button in table
- Settings: Toggle "Status" switch and save

**Deleting:**

1. Open settings dialog
2. Click "Delete Monitor" (red button)
3. Confirm deletion
4. Monitor removed from list

**Stats:**

- Total Monitors: Count of all monitors
- Active Monitors: Count where status = "active"
- Avg Latency: Average of all monitor latencies

**Mock Data:**

- 3 initial monitors
- Latency randomly generated (100-300ms)
- Last run times are static strings

**Future Enhancements:**

- Real-time latency updates
- Event history table
- Performance metrics charts
- Bulk actions (pause/delete multiple)
- Filter by status/network

---

### 3. Alerts Feature

**Purpose:** Configure automated notifications for critical events

**Key Components:**

- `CreateAlertDialog`: Create/edit alert rules

**Workflow:**

**Creating an Alert:**

1. Click "Create Rule"
2. Fill form:
   - Rule name
   - Severity level
   - Condition type (auto-updates placeholder)
   - Threshold value
   - Delivery channels (at least one)
3. Rule created with "enabled" status
4. Appears in table with badges

**Editing an Alert:**

1. Click edit icon (pencil)
2. Dialog opens pre-filled
3. Modify any fields
4. Click "Save Changes"
5. Rule updates in table

**Toggling:**

- Click switch in "Enabled" column
- Instantly enables/disables rule

**Deleting:**

1. Click delete icon (trash)
2. Confirm deletion
3. Rule removed from list

**Delivery Channels:**

- Email: SMTP notifications
- Slack: Webhook integration
- Telegram: Bot messages
- Webhook: Custom HTTP endpoint

**Severity Colors:**

- Critical: Red badge
- High: Orange badge
- Medium: Yellow badge
- Low: Gray badge

**Recent Alerts:**

- Shows last 3 triggered alerts
- Mock data only
- TODO: Connect to backend for live updates

**Future Enhancements:**

- Alert history page
- Real-time monitoring via WebSocket
- Advanced condition builder (AND/OR logic)
- Alert templates
- Analytics dashboard

---

### 4. Security Score Feature

**Purpose:** Calculate overall security health

**Calculation:**

```
Security Score = (Audit Results × 0.5) + (Active Monitors × 0.3) + (Alert Config × 0.2)
```

**Components:**

1. **Audit Results (50% weight)**
   - Based on audit findings
   - Critical issues reduce score significantly
   - Perfect audit = 100 points

2. **Active Monitors (30% weight)**
   - More monitors = higher score
   - Monitor uptime considered
   - Coverage percentage

3. **Alert Configuration (20% weight)**
   - Number of active alert rules
   - Notification channel diversity
   - Coverage of critical events

**Display:**

- Large score number (e.g., 94.2)
- Info icon opens modal
- Modal shows:
  - Overall score
  - Breakdown by category
  - Progress bars for each component
  - Formula explanation

**Mock Score:** 94.2 (hard-coded)

**Future Enhancements:**

- Real-time score updates
- Historical score chart
- Score improvement suggestions
- Industry benchmarks
- Export score report

---

### 5. Settings Feature

**Purpose:** Manage account, API keys, team, notifications, and billing

**Tabs:**

#### General

- Organization settings
- Email configuration
- Webhook URL
- Notification toggles
- 2FA toggle

#### API Keys

- List of API keys
- Show/hide key values
- Copy to clipboard
- Creation date
- Delete keys
- TODO: Add "Last Used" and "Calls Made"

#### Team

- List of team members
- Roles (Admin, Developer, Viewer)
- Join dates
- "Manage" button per member
- TODO: Add invite form, role change dropdown

#### Notifications

- Email toggle
- Slack toggle
- Telegram toggle
- Webhook URL input
- Save button
- TODO: Add "Test Notification" button

#### Billing

- 3 pricing plan cards
- Feature comparison
- Current plan highlighted
- Upgrade buttons
- Popular plan badge

**URL Navigation:**

- Tabs update URL: `?tab=general`
- Direct linking supported
- Browser back/forward works

**Future Enhancements:**

- Payment integration (Stripe)
- Invoice history
- Usage metrics
- Billing alerts
- Plan comparison table

---

### 6. Export Feature

**Purpose:** Download data as CSV

**Implementation:**

```typescript
// lib/export-utils.ts

export function exportToCSV(data: Array<Record<string, any>>, filename: string) {
  // Convert array of objects to CSV string
  const headers = Object.keys(data[0]).join(",");
  const rows = data.map((row) =>
    Object.values(row)
      .map((value) => (typeof value === "string" && value.includes(",") ? `"${value}"` : value))
      .join(",")
  );
  const csv = [headers, ...rows].join("\n");

  // Create blob and download
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${filename}-${new Date().toISOString().split("T")[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
```

**Usage:**

```typescript
// Prepare data
const prepareMonitorsForExport = (monitors: Monitor[]) => {
  return monitors.map((m) => ({
    Name: m.name,
    Address: m.address,
    Network: m.network,
    Status: m.status,
    Latency: m.latency,
    "Last Run": m.lastRun,
  }));
};

// Export
exportToCSV(prepareMonitorsForExport(monitors), "monitors");
```

**Available Exports:**

- Monitoring: Monitor list
- Audit Reports: Past audits
- Audit Logs: Event logs

**Future Enhancements:**

- PDF export (jsPDF)
- Excel export
- Custom column selection
- Date range filtering
- Scheduled exports

---

## User Flows

### Flow 1: New User Onboarding

1. **Land on homepage** (`/`)
   - See hero section
   - Read features
   - View pricing

2. **Click "Get Started"** → `/auth/register`
   - Fill registration form
   - Submit

3. **Redirected to dashboard** → `/core/overview`
   - See onboarding banner
   - View dashboard metrics
   - Notice empty/low activity

4. **Click "Run First Audit"** → `/core/audit/run`
   - Enter contract address
   - Select network
   - Click "Run Audit"
   - View results

5. **Click "Create Monitor"** → `/core/monitoring`
   - Click "Add Monitor"
   - Fill monitor form
   - Submit
   - See monitor in table

6. **Click "Set Up Alerts"** → `/core/alerts`
   - Click "Create Rule"
   - Fill alert form
   - Submit
   - See rule in table

7. **Security score improves**
   - Return to overview
   - See updated metrics
   - Dismiss onboarding banner

---

### Flow 2: Running a Contract Audit

1. **Navigate to Audit** → `/core/audit/run`

2. **Enter contract details:**
   - Contract address: `0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb`
   - Network: Ethereum
   - Optional: Paste source code

3. **Click "Run Audit"**
   - Form disabled
   - Loading spinner appears
   - 3-second wait

4. **View results:**
   - Risk score: 34 (Low Risk, green)
   - Total issues: 8
   - Critical: 1 (Reentrancy)
   - High: 2 (Unchecked call, Overflow)
   - Medium: 2 (Events, Centralization)
   - Low: 3 (Validation, Gas, Compiler)
   - Gas optimization: 72%
   - Best practices: 68%

5. **Review issues:**
   - Read descriptions
   - Note line numbers
   - Read recommendations

6. **Navigate to reports** → `/core/audit/reports`
   - See audit in history
   - Click "View Report" to revisit

7. **Export history** (optional)
   - Click "Export History"
   - Download CSV

---

### Flow 3: Setting Up a Monitor

1. **Navigate to Monitoring** → `/core/monitoring`

2. **Click "Add Monitor"**
   - Dialog opens

3. **Fill form:**
   - Name: "My DeFi Token Monitor"
   - Address: `0x1234567890123456789012345678901234567890`
   - Network: Polygon
   - Event Type: Transfer
   - Threshold: "> 1000 MATIC"
   - Interval: 300 seconds (5 minutes)

4. **Click "Create Monitor"**
   - Dialog closes
   - Monitor appears in table
   - Status: Active (green badge)
   - Latency: ~200ms (auto-generated)

5. **Monitor starts "running":**
   - Last Run: "just now"
   - Can pause/resume with button
   - Can open settings with gear icon

6. **Later: Edit monitor**
   - Click gear icon
   - Update name or threshold
   - Toggle notifications
   - Click "Save Changes"

7. **Eventually: Delete monitor**
   - Open settings
   - Click "Delete Monitor"
   - Confirm deletion
   - Monitor removed from list

---

### Flow 4: Configuring Alerts

1. **Navigate to Alerts** → `/core/alerts`

2. **Click "Create Rule"**
   - Dialog opens

3. **Fill form:**
   - Name: "Large Treasury Withdrawal"
   - Severity: Critical
   - Condition Type: Large Withdrawal (placeholder updates)
   - Threshold: "Amount > 500 ETH"
   - Delivery: Check Email and Slack

4. **Click "Create Rule"**
   - Dialog closes
   - Rule appears in table
   - Enabled: Yes (switch on)
   - Severity badge: Red (Critical)
   - Channels: Email + Slack badges

5. **Later: Alert triggers (mock):**
   - See in "Recent Alerts" section
   - Badge shows severity
   - Timestamp shows when it fired

6. **Edit rule:**
   - Click edit icon (pencil)
   - Modify threshold to "> 1000 ETH"
   - Click "Save Changes"
   - Rule updates in table

7. **Disable rule temporarily:**
   - Click toggle switch in "Enabled" column
   - Rule grays out
   - Toggle back to re-enable

8. **Delete rule:**
   - Click delete icon (trash)
   - Confirm deletion
   - Rule removed from list

---

### Flow 5: Team Management

1. **Navigate to Settings** → `/core/settings?tab=team`

2. **View team members:**
   - admin@chainshield.io (Admin)
   - dev@chainshield.io (Developer)
   - viewer@chainshield.io (Viewer)

3. **Click "Invite Member"** (TODO)
   - Form appears (future)
   - Enter email and role
   - Send invitation

4. **Click "Manage" on member** (TODO)
   - Dropdown opens (future)
   - Change role
   - Remove member

5. **Navigate to Billing tab** → `?tab=billing`

6. **Review current plan:**
   - Pro plan highlighted
   - See features

7. **Consider upgrade:**
   - View Enterprise features
   - Click "Contact Sales" (TODO)

---

## Backend Integration Guide

### Current State

- **All data is mock**
- **No persistence** (session only)
- **No real API calls**
- **TODO comments** mark integration points

---

### Step 1: Set Up Backend

**Recommended Stack:**

- **Framework**: Node.js with Express or Next.js API routes
- **ORM**: TypeORM (per user preference)
- **Database**: PostgreSQL or MySQL
- **Authentication**: Supabase Auth or NextAuth
- **Real-time**: WebSocket (Socket.io or native WebSocket)

**Database Schema:**

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  created_at TIMESTAMP DEFAULT NOW()
);

-- Monitors
CREATE TABLE monitors (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  name VARCHAR(255) NOT NULL,
  address VARCHAR(42) NOT NULL,
  network VARCHAR(50) NOT NULL,
  event_type VARCHAR(50) NOT NULL,
  threshold VARCHAR(255),
  interval INT NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  last_run TIMESTAMP,
  latency INT,
  notifications JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Alert Rules
CREATE TABLE alert_rules (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  name VARCHAR(255) NOT NULL,
  severity VARCHAR(20) NOT NULL,
  condition_type VARCHAR(50) NOT NULL,
  condition_threshold VARCHAR(255) NOT NULL,
  enabled BOOLEAN DEFAULT TRUE,
  delivery_channels JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Audits
CREATE TABLE audits (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  contract_address VARCHAR(42) NOT NULL,
  network VARCHAR(50) NOT NULL,
  risk_score INT,
  status VARCHAR(20) DEFAULT 'pending',
  issues JSONB,
  gas_optimization JSONB,
  best_practices JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Audit Logs
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  contract VARCHAR(255) NOT NULL,
  event VARCHAR(255) NOT NULL,
  severity VARCHAR(20),
  status VARCHAR(20),
  details JSONB,
  timestamp TIMESTAMP DEFAULT NOW()
);
```

---

### Step 2: Create API Routes

**Next.js API Routes** (`app/api/`)

#### Authentication

```typescript
// app/api/auth/register/route.ts
export async function POST(request: Request) {
  const { email, password, name } = await request.json();

  // TODO: Hash password
  // TODO: Create user in database
  // TODO: Return JWT token

  return Response.json({ user, token });
}

// app/api/auth/login/route.ts
export async function POST(request: Request) {
  const { email, password } = await request.json();

  // TODO: Verify credentials
  // TODO: Generate JWT token

  return Response.json({ user, token });
}
```

#### Monitors

```typescript
// app/api/monitors/route.ts
export async function GET(request: Request) {
  // TODO: Get user from auth token
  // TODO: Fetch monitors from database

  return Response.json(monitors);
}

export async function POST(request: Request) {
  const monitor = await request.json();

  // TODO: Validate input
  // TODO: Insert into database
  // TODO: Start monitor service

  return Response.json(newMonitor);
}

// app/api/monitors/[id]/route.ts
export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const updates = await request.json();

  // TODO: Update database
  // TODO: Restart monitor if needed

  return Response.json(updatedMonitor);
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  // TODO: Delete from database
  // TODO: Stop monitor service

  return Response.json({ success: true });
}
```

#### Alert Rules

```typescript
// app/api/alerts/rules/route.ts
export async function GET(request: Request) {
  // TODO: Fetch from database
  return Response.json(alertRules);
}

export async function POST(request: Request) {
  const rule = await request.json();

  // TODO: Validate
  // TODO: Insert into database
  // TODO: Register with alert service

  return Response.json(newRule);
}

// app/api/alerts/rules/[id]/route.ts
export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const updates = await request.json();

  // TODO: Update database
  // TODO: Update alert service

  return Response.json(updatedRule);
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  // TODO: Delete from database
  // TODO: Unregister from alert service

  return Response.json({ success: true });
}
```

#### Audits

```typescript
// app/api/audit/run/route.ts
export async function POST(request: Request) {
  const { address, code, network } = await request.json();

  // TODO: Validate address
  // TODO: Fetch contract code if not provided
  // TODO: Run security analysis (external service?)
  // TODO: Store results in database

  return Response.json(auditReport);
}

// app/api/audit/reports/route.ts
export async function GET(request: Request) {
  // TODO: Fetch past audits from database
  return Response.json(audits);
}

// app/api/audit/reports/[id]/route.ts
export async function GET(request: Request, { params }: { params: { id: string } }) {
  // TODO: Fetch specific audit from database
  return Response.json(audit);
}
```

#### Audit Logs

```typescript
// app/api/audit/logs/route.ts
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const dateFrom = searchParams.get("dateFrom");
  const dateTo = searchParams.get("dateTo");
  const status = searchParams.get("status");

  // TODO: Query database with filters

  return Response.json(logs);
}

// app/api/audit/logs/[id]/route.ts
export async function GET(request: Request, { params }: { params: { id: string } }) {
  // TODO: Fetch log details
  return Response.json(logDetails);
}
```

---

### Step 3: Update Frontend API Calls

#### Example: Monitoring Page

**Before (Mock):**

```typescript
const [monitors, setMonitors] = useState<Monitor[]>(initialMonitors);

const handleAddMonitor = (newMonitor: Omit<Monitor, "id">) => {
  const monitor: Monitor = {
    ...newMonitor,
    id: Date.now().toString(),
  };
  setMonitors([...monitors, monitor]);
};
```

**After (Real API):**

```typescript
const [monitors, setMonitors] = useState<Monitor[]>([]);
const [loading, setLoading] = useState(true);

// Fetch on mount
useEffect(() => {
  const fetchMonitors = async () => {
    const response = await fetch("/api/monitors", {
      headers: {
        Authorization: `Bearer ${getToken()}`,
      },
    });
    const data = await response.json();
    setMonitors(data);
    setLoading(false);
  };

  fetchMonitors();
}, []);

// Create monitor
const handleAddMonitor = async (newMonitor: Omit<Monitor, "id">) => {
  const response = await fetch("/api/monitors", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(newMonitor),
  });

  const monitor = await response.json();
  setMonitors([...monitors, monitor]);
};

// Update monitor
const handleSaveMonitor = async (updatedMonitor: Monitor) => {
  await fetch(`/api/monitors/${updatedMonitor.id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify(updatedMonitor),
  });

  setMonitors(monitors.map((m) => (m.id === updatedMonitor.id ? updatedMonitor : m)));
};

// Delete monitor
const handleDeleteMonitor = async (monitorId: string) => {
  await fetch(`/api/monitors/${monitorId}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });

  setMonitors(monitors.filter((m) => m.id !== monitorId));
};
```

---

### Step 4: Add Authentication

**Install Supabase (or NextAuth):**

```bash
npm install @supabase/supabase-js
```

**Create Supabase client:**

```typescript
// lib/supabase.ts
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);
```

**Update auth pages:**

```typescript
// app/auth/login/page.tsx
const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    setError(error.message);
  } else {
    router.push("/core/overview");
  }

  setIsLoading(false);
};
```

**Protect routes:**

```typescript
// middleware.ts
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  // Protected routes
  if (req.nextUrl.pathname.startsWith("/core") && !session) {
    return NextResponse.redirect(new URL("/auth/login", req.url));
  }

  // Auth routes (redirect if logged in)
  if (req.nextUrl.pathname.startsWith("/auth") && session) {
    return NextResponse.redirect(new URL("/core/overview", req.url));
  }

  return res;
}

export const config = {
  matcher: ["/core/:path*", "/auth/:path*"],
};
```

---

### Step 5: Add Real-time Updates

**WebSocket for live alerts:**

```typescript
// lib/websocket.ts
let ws: WebSocket | null = null;

export function connectWebSocket(userId: string) {
  ws = new WebSocket(`wss://api.chainshield.io/ws/${userId}`);

  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);

    switch (data.type) {
      case "alert":
        // Handle new alert
        showToast(data.alert);
        break;
      case "monitor_update":
        // Update monitor latency
        updateMonitorLatency(data.monitorId, data.latency);
        break;
      case "audit_complete":
        // Notify audit completion
        showAuditComplete(data.auditId);
        break;
    }
  };

  ws.onerror = (error) => {
    console.error("WebSocket error:", error);
  };

  ws.onclose = () => {
    // Reconnect after 5 seconds
    setTimeout(() => connectWebSocket(userId), 5000);
  };
}

export function disconnectWebSocket() {
  if (ws) {
    ws.close();
    ws = null;
  }
}
```

**Use in components:**

```typescript
// app/core/layout.tsx
useEffect(() => {
  const userId = getCurrentUserId();
  connectWebSocket(userId);

  return () => {
    disconnectWebSocket();
  };
}, []);
```

---

### Step 6: Add Background Jobs

**Monitor Service** (runs on backend):

```typescript
// services/monitor-service.ts
import { Monitor } from "@/lib/types/monitor";
import { checkContractEvent } from "./blockchain";
import { sendAlert } from "./alert-service";

class MonitorService {
  private intervals: Map<string, NodeJS.Timeout> = new Map();

  startMonitor(monitor: Monitor) {
    if (this.intervals.has(monitor.id)) {
      return; // Already running
    }

    const interval = setInterval(async () => {
      const startTime = Date.now();

      try {
        const events = await checkContractEvent(
          monitor.address,
          monitor.network,
          monitor.eventType
        );

        const latency = Date.now() - startTime;

        // Update last run and latency in database
        await updateMonitor(monitor.id, {
          lastRun: new Date(),
          latency: `${latency}ms`,
        });

        // Check threshold and trigger alerts if needed
        if (this.exceedsThreshold(events, monitor.threshold)) {
          await sendAlert(monitor);
        }
      } catch (error) {
        console.error(`Monitor ${monitor.id} error:`, error);
      }
    }, monitor.interval * 1000);

    this.intervals.set(monitor.id, interval);
  }

  stopMonitor(monitorId: string) {
    const interval = this.intervals.get(monitorId);
    if (interval) {
      clearInterval(interval);
      this.intervals.delete(monitorId);
    }
  }

  private exceedsThreshold(events: any[], threshold: string): boolean {
    // Parse threshold string and check events
    // e.g., "> 100 ETH" → check if any event value > 100
    // TODO: Implement threshold logic
    return false;
  }
}

export const monitorService = new MonitorService();
```

**Start monitors on app boot:**

```typescript
// server.ts or API startup
import { monitorService } from "./services/monitor-service";
import { getAllActiveMonitors } from "./db/monitors";

async function startMonitors() {
  const monitors = await getAllActiveMonitors();
  monitors.forEach((monitor) => {
    monitorService.startMonitor(monitor);
  });
}

startMonitors();
```

---

### Step 7: Integrate Audit Service

**Option A: External API (e.g., Mythril, Slither)**

```typescript
// services/audit-service.ts
export async function runAudit(address: string, network: string, code?: string) {
  // Fetch contract code if not provided
  if (!code) {
    code = await fetchContractCode(address, network);
  }

  // Call external audit service
  const response = await fetch("https://audit-api.example.com/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "API-Key": process.env.AUDIT_API_KEY!,
    },
    body: JSON.stringify({ code, network }),
  });

  const result = await response.json();

  // Transform to our format
  return {
    contractAddress: address,
    network,
    timestamp: new Date().toISOString(),
    riskScore: calculateRiskScore(result.issues),
    totalIssues: result.issues.length,
    issues: groupIssuesBySeverity(result.issues),
    gasOptimization: result.gasOptimization,
    bestPractices: result.bestPractices,
  };
}

function calculateRiskScore(issues: any[]): number {
  let score = 0;
  issues.forEach((issue) => {
    switch (issue.severity) {
      case "critical":
        score += 30;
        break;
      case "high":
        score += 15;
        break;
      case "medium":
        score += 5;
        break;
      case "low":
        score += 1;
        break;
    }
  });
  return Math.min(score, 100);
}
```

**Option B: Run Analysis Internally**

```bash
# Install Slither
pip install slither-analyzer

# Run from Node.js
```

```typescript
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

export async function runSlitherAnalysis(contractPath: string) {
  try {
    const { stdout, stderr } = await execAsync(`slither ${contractPath} --json -`);
    const results = JSON.parse(stdout);
    return parseSlitherResults(results);
  } catch (error) {
    console.error("Slither analysis failed:", error);
    throw error;
  }
}
```

---

### Step 8: Add Email Notifications

**Install Nodemailer:**

```bash
npm install nodemailer
```

**Create email service:**

```typescript
// services/email-service.ts
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendAlertEmail(to: string, alertRule: AlertRule, eventDetails: any) {
  const severityColors = {
    critical: "#dc2626",
    high: "#f97316",
    medium: "#facc15",
    low: "#6b7280",
  };

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: ${severityColors[alertRule.severity]}; color: white; padding: 20px; border-radius: 8px 8px 0 0;">
        <h1 style="margin: 0;">🚨 ChainShield Alert</h1>
      </div>
      <div style="border: 1px solid #e5e7eb; padding: 20px; border-radius: 0 0 8px 8px;">
        <h2 style="margin-top: 0;">${alertRule.name}</h2>
        <p><strong>Severity:</strong> ${alertRule.severity.toUpperCase()}</p>
        <p><strong>Condition:</strong> ${alertRule.conditionThreshold}</p>
        <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
        <h3>Event Details:</h3>
        <pre style="background: #f3f4f6; padding: 12px; border-radius: 4px; overflow-x: auto;">${JSON.stringify(eventDetails, null, 2)}</pre>
        <a href="https://chainshield.io/core/alerts" style="display: inline-block; background: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 20px;">View in Dashboard</a>
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: '"ChainShield" <alerts@chainshield.io>',
    to,
    subject: `[${alertRule.severity.toUpperCase()}] ${alertRule.name}`,
    html,
  });
}
```

---

### Step 9: Add Slack Integration

**Install Slack SDK:**

```bash
npm install @slack/webhook
```

**Create Slack service:**

```typescript
// services/slack-service.ts
import { IncomingWebhook } from "@slack/webhook";

export async function sendSlackAlert(webhookUrl: string, alertRule: AlertRule, eventDetails: any) {
  const webhook = new IncomingWebhook(webhookUrl);

  const severityEmojis = {
    critical: "🔴",
    high: "🟠",
    medium: "🟡",
    low: "⚪",
  };

  await webhook.send({
    blocks: [
      {
        type: "header",
        text: {
          type: "plain_text",
          text: `${severityEmojis[alertRule.severity]} ${alertRule.name}`,
        },
      },
      {
        type: "section",
        fields: [
          {
            type: "mrkdwn",
            text: `*Severity:*\n${alertRule.severity.toUpperCase()}`,
          },
          {
            type: "mrkdwn",
            text: `*Condition:*\n${alertRule.conditionThreshold}`,
          },
        ],
      },
      {
        type: "section",
        text: {
          type: "mrkdwn",
          text: `\`\`\`${JSON.stringify(eventDetails, null, 2)}\`\`\``,
        },
      },
      {
        type: "actions",
        elements: [
          {
            type: "button",
            text: {
              type: "plain_text",
              text: "View in Dashboard",
            },
            url: "https://chainshield.io/core/alerts",
            style: "primary",
          },
        ],
      },
    ],
  });
}
```

---

### Step 10: Testing

**Set up test environment:**

```bash
# Install testing libraries
npm install --save-dev @testing-library/react @testing-library/jest-dom jest
```

**Example test:**

```typescript
// __tests__/monitoring.test.tsx
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import MonitoringPage from "@/app/core/monitoring/page";

describe("Monitoring Page", () => {
  it("renders monitor list", () => {
    render(<MonitoringPage />);
    expect(screen.getByText("Token Balance Monitor")).toBeInTheDocument();
  });

  it("opens add monitor dialog", async () => {
    render(<MonitoringPage />);

    const addButton = screen.getByText("Add Monitor");
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getByText("Create Monitor")).toBeInTheDocument();
    });
  });

  it("creates new monitor", async () => {
    render(<MonitoringPage />);

    // Open dialog
    fireEvent.click(screen.getByText("Add Monitor"));

    // Fill form
    fireEvent.change(screen.getByLabelText("Monitor Name"), {
      target: { value: "Test Monitor" },
    });
    fireEvent.change(screen.getByLabelText("Contract Address"), {
      target: { value: "0x1234567890123456789012345678901234567890" },
    });

    // Submit
    fireEvent.click(screen.getByText("Create Monitor"));

    // Verify
    await waitFor(() => {
      expect(screen.getByText("Test Monitor")).toBeInTheDocument();
    });
  });
});
```

---

## Development Guidelines

### Code Style

**TypeScript:**

- Use `interface` for object shapes
- Use `type` for unions, intersections, or complex types
- Enable strict mode in `tsconfig.json`
- Prefer `const` over `let`
- Use async/await over promises

**React:**

- Use functional components with hooks
- Use `"use client"` directive for client components
- Extract reusable logic into custom hooks
- Memoize expensive calculations with `useMemo`
- Memoize callbacks with `useCallback`

**Naming:**

- Components: PascalCase (`MyComponent`)
- Files: kebab-case (`my-component.tsx`)
- Functions: camelCase (`handleClick`)
- Constants: UPPER_SNAKE_CASE (`API_URL`)
- Types: PascalCase (`UserProfile`)

**Comments:**

- Write comments like a senior developer
- Focus on "why", not "what"
- Use TODO comments for future work
- No AI-generated comment patterns

---

### File Organization

**Component Structure:**

```
components/
├── core/              # App-specific components
│   └── my-feature.tsx
└── ui/                # Reusable UI primitives
    └── button.tsx
```

**Route Structure:**

```
app/
├── (landing)/         # Landing page group
├── auth/              # Auth routes
└── core/              # Dashboard routes (protected)
    └── feature/
        └── page.tsx
```

**Lib Structure:**

```
lib/
├── types/             # TypeScript interfaces
├── mock-data/         # Mock data modules
├── utils.ts           # Utility functions
└── export-utils.ts    # Export helpers
```

---

### State Management

**Current Pattern:**

- Local component state with `useState`
- No global state management
- Props drilling for shared data

**Future Pattern (when needed):**

- Zustand for global state
- React Query for server state
- Context API for theme/auth only

---

### Error Handling

**API Errors:**

```typescript
try {
  const response = await fetch("/api/monitors");
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  const data = await response.json();
  return data;
} catch (error) {
  console.error("Failed to fetch monitors:", error);
  // Show user-friendly error message
  toast.error("Failed to load monitors. Please try again.");
}
```

**Form Validation:**

```typescript
// Use HTML5 validation
<Input required pattern="^0x[a-fA-F0-9]{40}$" />

// Or custom validation
const validateAddress = (address: string): boolean => {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
};
```

---

### Performance

**Optimization Tips:**

- Use `<Image>` from `next/image` for images
- Lazy load non-critical components with `React.lazy()`
- Use `loading.tsx` and `error.tsx` for route segments
- Debounce search inputs
- Virtualize long lists (react-window)

**Monitoring:**

- Use Next.js Analytics
- Monitor Core Web Vitals
- Track API response times
- Log errors to Sentry

---

### Accessibility

**Requirements:**

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- Focus management
- Color contrast (WCAG AA)
- Screen reader support

**Example:**

```tsx
<button
  onClick={handleClick}
  aria-label="Close dialog"
  aria-expanded={isOpen}
  aria-controls="dialog-content"
>
  <X className="h-4 w-4" />
  <span className="sr-only">Close</span>
</button>
```

---

### Security

**Best Practices:**

- Validate all user input
- Sanitize HTML output
- Use HTTPS only
- Implement CSRF protection
- Rate limit API endpoints
- Use parameterized queries (SQL injection prevention)
- Store secrets in environment variables
- Implement proper authentication/authorization

**Example:**

```typescript
// Validate Ethereum address
const isValidAddress = (address: string): boolean => {
  return /^0x[a-fA-F0-9]{40}$/.test(address);
};

// Sanitize user input
import DOMPurify from "isomorphic-dompurify";
const clean = DOMPurify.sanitize(userInput);
```

---

### Git Workflow

**Commit Messages (Conventional Commits):**

```
feat(monitoring): add export CSV functionality
fix(alerts): correct severity badge colors
docs(readme): update installation instructions
refactor(audit): extract report component
chore(deps): update Next.js to v15
```

**Branch Naming:**

```
feature/add-csv-export
fix/alert-badge-colors
refactor/audit-report
chore/update-deps
```

**Pull Request Process:**

1. Create feature branch
2. Implement changes
3. Write tests
4. Update documentation
5. Create PR with description
6. Code review
7. Merge to main

---

### Deployment

**Vercel (Recommended):**

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Production
vercel --prod
```

**Environment Variables:**

```env
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# External APIs
AUDIT_API_KEY=your-audit-api-key
SMTP_HOST=smtp.example.com
SMTP_USER=your-email
SMTP_PASS=your-password
```

**Build Configuration:**

```json
// package.json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "format": "prettier --write .",
    "type-check": "tsc --noEmit"
  }
}
```

---

## Summary

ChainShield v2 is a **fully functional frontend application** with:

✅ **5 main dashboard pages**
✅ **Complete CRUD operations** (mock data)
✅ **Beautiful Supabase-inspired UI**
✅ **Dark/light mode**
✅ **Responsive design**
✅ **TypeScript with full type safety**
✅ **shadcn/ui component library**
✅ **Export functionality (CSV)**
✅ **Onboarding flow**
✅ **Security score calculation**

🚧 **Ready for backend integration:**

- Mock data in place
- TODO comments marking integration points
- Clear API structure defined
- TypeORM preferred for database
- WebSocket ready for real-time updates

📚 **Well-documented:**

- Comprehensive README
- Feature-specific docs
- Implementation status tracking
- This complete context document

🎯 **Next Steps:**

1. Set up backend (Node.js + TypeORM + PostgreSQL)
2. Create API routes
3. Integrate authentication (Supabase Auth)
4. Connect frontend to backend
5. Implement real audit service
6. Add WebSocket for real-time updates
7. Deploy to production (Vercel + your backend)

---

**End of Document**

This context document contains everything needed to understand, maintain, and extend ChainShield v2. Use it as a reference for development, onboarding new team members, or providing context to AI assistants.
