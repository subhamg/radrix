# Audit Module Navigation Restructure

## Overview
The Audit module has been restructured with proper navigation hierarchy and separated pages for better UX and clearer export flows.

## Visual Structure

```
┌─────────────────────────────────────────────────────────────┐
│ SIDEBAR                                                     │
├─────────────────────────────────────────────────────────────┤
│ Overview                                                    │
│ ► Audit (expanded when active)                             │
│   ├─ Run Audit     → /core/audit/run                       │
│   ├─ Reports       → /core/audit/reports                   │
│   └─ Logs          → /core/audit/logs                      │
│ Monitoring                                                  │
│ Alerts                                                      │
│ Settings                                                    │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ RUN AUDIT (/core/audit/run)                                │
├─────────────────────────────────────────────────────────────┤
│ [Contract Address Input]                                   │
│ [Network Selector]                                          │
│ [Optional Code Textarea]                                    │
│ [Run Audit Button]                                          │
│                                                             │
│ → Results appear inline after submission                   │
│ → Risk Score + Issues + Suggestions                        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ REPORTS (/core/audit/reports)        [Export History CSV] │
├─────────────────────────────────────────────────────────────┤
│ Past Audits Table:                                          │
│ Date | Contract | Network | Risk Score | Status | [View]   │
│ ───────────────────────────────────────────────────────────│
│ Each [View] → /core/audit/reports/{id}                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ REPORT DETAILS (/core/audit/reports/[id])                  │
│                        [Export JSON] [Export CSV] [PDF]     │
├─────────────────────────────────────────────────────────────┤
│ ┌──────────────┐  ┌──────────────┐                         │
│ │ Audit Summary│  │ Risk Score   │                         │
│ └──────────────┘  └──────────────┘                         │
│                                                             │
│ Security Issues Table (exportable as CSV)                  │
│ Gas Optimizations                                           │
│ Best Practices                                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│ LOGS (/core/audit/logs)                 [Export Logs CSV]  │
├─────────────────────────────────────────────────────────────┤
│ [Filter: Date Range | Status]                              │
│                                                             │
│ Event Logs Table:                                           │
│ Timestamp | Contract | Event | Severity | Status | [View]  │
│ ───────────────────────────────────────────────────────────│
│ Each [View] → /core/audit/logs/{id}                        │
└─────────────────────────────────────────────────────────────┘
```

## Changes Made

### 1. Sidebar Navigation Update
**File**: `/components/core/sidebar.tsx`

- Added sub-menu items under the **Audit** section:
  - **Run Audit** → `/core/audit/run` (Play icon)
  - **Reports** → `/core/audit/reports` (FileText icon)
  - **Logs** → `/core/audit/logs` (ScrollText icon)
- Sub-items expand when the Audit section is active
- Active sub-item highlighted with primary color

### 2. New Route Structure

```
/core/audit
├── page.tsx              → Redirects to /core/audit/run
├── /run
│   └── page.tsx          → Run new contract audit
├── /reports
│   ├── page.tsx          → View past audits table
│   └── /[id]
│       └── page.tsx      → Detailed audit report with export
└── /logs
    ├── page.tsx          → View audit logs with filters
    └── /[id]
        └── page.tsx      → Individual log details (existing)
```

### 3. Page Details

#### `/core/audit/run/page.tsx`
- **Purpose**: Run new contract audits
- **Features**:
  - Contract address input
  - Network selection
  - Optional code paste
  - Live audit results display
  - Mock audit report generation
- **Export**: None (only shows results after running)
- **TODO**: Backend integration for real audit API

#### `/core/audit/reports/page.tsx`
- **Purpose**: View all past audit reports
- **Features**:
  - Table of past audits with:
    - Date, Contract Name, Address
    - Network, Risk Score, Status
  - Color-coded risk scores and status badges
  - "View Report" button for each audit
- **Export**: "Export History" button (CSV of all audits)
- **Navigation**: Links to `/core/audit/reports/[id]`

#### `/core/audit/reports/[id]/page.tsx`
- **Purpose**: Detailed view of a specific audit report
- **Features**:
  - Audit summary card (contract info, date, status)
  - Risk score visualization with progress bar
  - Security issues table (grouped by severity)
  - Gas optimization suggestions
  - Best practices recommendations
- **Export**: Three buttons:
  - **Export JSON** → Full report in JSON format
  - **Export CSV** → Issues table as CSV
  - **Export PDF** → TODO: Implement with PDF library
- **Icons**: Severity-based icons (AlertTriangle, Info, CheckCircle)
- **Toast notifications**: Success feedback on export

#### `/core/audit/logs/page.tsx`
- **Purpose**: View contract event logs
- **Features**:
  - Filter section (date range, status)
  - Event logs table with:
    - Timestamp, Contract, Event
    - Severity, Status
  - "View Details" links to individual logs
- **Export**: "Export Logs CSV" button
- **TODO**: Connect filters to backend API

#### `/core/audit/logs/[id]/page.tsx` (existing)
- **Purpose**: Individual log entry details
- **Features** (unchanged):
  - Transaction hash with copy
  - Full event information
  - Raw JSON payload toggle
  - Export JSON button

### 4. Updated Navigation References

**Updated Files**:
- `/app/core/overview/page.tsx`: "Run New Audit" button → `/core/audit/run`
- `/components/core/onboarding-banner.tsx`: "Run First Audit" button → `/core/audit/run`

### 5. Dependencies Added

**package.json**:
- `sonner: ^1.4.0` → Toast notifications for export feedback

**app/layout.tsx**:
- Added `<Toaster position="top-right" />` from sonner

## Export Flow Summary

| Page | Export Button | Exports |
|------|---------------|---------|
| Run Audit | None | N/A (results shown inline) |
| Reports | Export History | CSV of all past audits |
| Report Details | Export JSON | Full report JSON |
| Report Details | Export CSV | Issues table CSV |
| Report Details | Export PDF | TODO: PDF report |
| Logs | Export Logs CSV | All event logs CSV |
| Log Details | Export JSON | Single log JSON |

## User Flow

1. **New Audit**:
   - Sidebar → Audit → Run Audit
   - Fill form → Run Audit
   - View results inline
   - (Results auto-saved to Reports)

2. **View Past Audits**:
   - Sidebar → Audit → Reports
   - Browse table of past audits
   - Click "View Report" → Detailed report page
   - Export individual report (JSON/CSV/PDF)

3. **View Event Logs**:
   - Sidebar → Audit → Logs
   - Filter logs (optional)
   - Click "View Details" → Log details page
   - Export specific log or all logs

## Backend Integration TODOs

- [ ] `/core/audit/run`: Connect to real audit engine API
- [ ] `/core/audit/reports`: Fetch past audits from database
- [ ] `/core/audit/reports/[id]`: Fetch specific report data
- [ ] `/core/audit/logs`: Connect filters to backend API
- [ ] `/core/audit/logs/[id]`: Fetch real transaction data
- [ ] Implement PDF export library (e.g., jsPDF, react-pdf)

## Design Consistency

All pages maintain:
- ✅ Supabase-like dark theme
- ✅ Rounded-2xl cards with soft shadows
- ✅ Color-coded severity badges (critical=red, high=orange, medium=yellow, low=green)
- ✅ Consistent PageHeader component
- ✅ shadcn/ui components throughout
- ✅ Lucide React icons
- ✅ Responsive layout
- ✅ Senior developer style comments

## Testing Checklist

- [x] Sidebar sub-menu expands on Audit selection
- [x] All routes redirect correctly
- [x] `/core/audit` redirects to `/core/audit/run`
- [x] Run Audit form submits and shows results
- [x] Reports table displays mock data
- [x] "View Report" navigates to correct detail page
- [x] Report detail page shows all sections
- [x] Export buttons trigger correct actions
- [x] Toast notifications appear on export
- [x] Logs page displays and filters
- [x] Log details page shows transaction info
- [x] All navigation links updated (Overview, Onboarding)

