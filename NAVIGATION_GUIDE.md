# ChainShield Navigation Guide

## Sidebar Structure

```
ChainShield Dashboard
├─ 📊 Overview                  → /core/overview
├─ 🛡️  Audit                     → /core/audit (redirects to /run)
│  ├─ ▶️  Run Audit             → /core/audit/run
│  ├─ 📄 Reports                → /core/audit/reports
│  └─ 📜 Logs                   → /core/audit/logs
├─ 📡 Monitoring                → /core/monitoring
├─ 🔔 Alerts                    → /core/alerts
└─ ⚙️  Settings                  → /core/settings
```

## Quick Navigation Reference

### Overview Dashboard (`/core/overview`)
- View security stats (score, contracts, monitors, alerts)
- Security trends charts (Line chart, Pie chart)
- Recent activity feed
- Quick action: "Run New Audit" → `/core/audit/run`
- Onboarding banner (dismissible)

### Audit Section

#### Run Audit (`/core/audit/run`)
- **Purpose**: Execute new contract audits
- **Actions**:
  - Enter contract address
  - Select network (Ethereum, Polygon, BSC, etc.)
  - Optionally paste contract code
  - Click "Run Audit" → Results appear inline
- **Export**: None (results shown immediately)
- **Navigation**: Results auto-save to Reports

#### Reports (`/core/audit/reports`)
- **Purpose**: Browse past audit reports
- **Display**: Table with Date, Contract, Network, Risk Score, Status
- **Actions**:
  - "View Report" → `/core/audit/reports/[id]`
  - "Export History" → CSV of all audits
- **Filter**: None (backend integration TODO)

#### Report Details (`/core/audit/reports/[id]`)
- **Purpose**: Detailed view of single audit report
- **Sections**:
  - Audit Summary (contract info, date)
  - Risk Score visualization
  - Security Issues table (grouped by severity)
  - Gas Optimization suggestions
  - Best Practices recommendations
- **Export Options**:
  - Export JSON (full report)
  - Export CSV (issues only)
  - Export PDF (TODO)
- **Navigation**: Back to Reports

#### Logs (`/core/audit/logs`)
- **Purpose**: View contract event logs
- **Filter**: Date range, Status (TODO: connect to backend)
- **Display**: Table with Timestamp, Contract, Event, Severity, Status
- **Actions**:
  - "View Details" → `/core/audit/logs/[id]`
  - "Export Logs CSV" → CSV of all logs
- **Use Case**: Debug contract events, monitor transactions

#### Log Details (`/core/audit/logs/[id]`)
- **Purpose**: Individual log entry details
- **Display**:
  - Transaction hash (with copy button)
  - Contract address
  - Event details
  - Severity and timestamp
  - Raw JSON payload (toggle)
- **Export**: Export JSON
- **Navigation**: Back to Logs

### Monitoring (`/core/monitoring`)
- **Purpose**: Manage active contract monitors
- **Actions**:
  - "Add Monitor" → Opens dialog
  - Edit monitor → Gear icon → Settings dialog
  - Pause/Resume → Toggle in table
  - Delete → Confirmation dialog
  - "Export CSV" → All monitors
- **Monitor Settings**:
  - Name, Threshold, Interval
  - Status (active/paused)
  - Notifications (Email, Slack, Webhook)

### Alerts (`/core/alerts`)
- **Purpose**: Configure alert rules
- **Actions**:
  - "Create Rule" → Opens dialog
  - Edit rule → Pencil icon
  - Delete rule → Trash icon → Confirmation
  - Toggle enabled/disabled → Switch
- **Rule Configuration**:
  - Rule Name, Severity
  - Condition Type, Threshold
  - Delivery Channels (Email, Slack, Telegram, Webhook)

### Settings (`/core/settings`)
- **Tabs**:
  1. **General** - Organization name, timezone
  2. **API Keys** - Generate, show/hide, regenerate, delete
  3. **Team** - Member list, invite, manage roles
  4. **Notifications** - Email, Slack, Telegram, Webhook configs
  5. **Billing** - Plan comparison, usage stats, upgrade button

## Common User Flows

### 1. New User Onboarding
```
Overview (see banner) → Run First Audit → /core/audit/run
                     → Create Monitor → /core/monitoring
                     → Set Up Alerts → /core/alerts
```

### 2. Run an Audit
```
Sidebar → Audit → Run Audit → Fill form → Run Audit → View results inline
                                        → Auto-saved to Reports
```

### 3. Review Past Audit
```
Sidebar → Audit → Reports → View Report → /core/audit/reports/[id]
                                        → Export JSON/CSV/PDF
```

### 4. Check Event Logs
```
Sidebar → Audit → Logs → Filter (optional) → View Details → /core/audit/logs/[id]
                                           → Export JSON
                                           → Export all logs CSV
```

### 5. Add a Monitor
```
Sidebar → Monitoring → Add Monitor → Fill dialog → Create Monitor → Appears in table
```

### 6. Configure Alert
```
Sidebar → Alerts → Create Rule → Fill dialog → Save Rule → Appears in table
```

### 7. Export Data
| Data Type | Location | Button | Format |
|-----------|----------|--------|--------|
| All Audits | `/core/audit/reports` | Export History | CSV |
| Single Audit | `/core/audit/reports/[id]` | Export JSON/CSV/PDF | JSON/CSV/PDF |
| All Logs | `/core/audit/logs` | Export Logs CSV | CSV |
| Single Log | `/core/audit/logs/[id]` | Export JSON | JSON |
| All Monitors | `/core/monitoring` | Export CSV | CSV |

## Keyboard Shortcuts (Future Enhancement)
- TODO: Implement keyboard navigation
- Suggested:
  - `Cmd/Ctrl + K` → Quick search
  - `Cmd/Ctrl + N` → New audit
  - `Cmd/Ctrl + M` → New monitor
  - `Cmd/Ctrl + L` → New alert
  - `Esc` → Close dialogs

## Mobile Navigation (Responsive)
- Hamburger menu on mobile
- Sidebar collapses on small screens
- Sub-menus expand on tap
- Full functionality maintained

## Color-Coding Reference

### Severity Badges
- 🔴 **Critical** → Red (`destructive`)
- 🟠 **High** → Orange (`warning`)
- 🟡 **Medium** → Yellow (`default`)
- 🟢 **Low** → Green (`secondary`)

### Status Badges
- ✅ **Active/Completed** → Green (`success`)
- ⏸️ **Paused/In-Progress** → Yellow (`warning`)
- ❌ **Failed** → Red (`destructive`)

### Risk Score Colors
- **70-100** → Red (High Risk)
- **40-69** → Orange (Medium Risk)
- **0-39** → Green (Low Risk)

## Icons Reference (Lucide React)

| Feature | Icon | Component |
|---------|------|-----------|
| Overview | LayoutDashboard | `<LayoutDashboard />` |
| Audit | Shield | `<Shield />` |
| Run Audit | Play | `<Play />` |
| Reports | FileText | `<FileText />` |
| Logs | ScrollText | `<ScrollText />` |
| Monitoring | Activity | `<Activity />` |
| Alerts | Bell | `<Bell />` |
| Settings | Settings | `<Settings />` |
| Export | Download | `<Download />` |
| View | Eye | `<Eye />` |
| Edit | Edit | `<Edit />` |
| Delete | Trash2 | `<Trash2 />` |
| Copy | Copy | `<Copy />` |
| Info | Info | `<Info />` |

## Future Enhancements
- [ ] Search functionality across all pages
- [ ] Filter persistence (save filters in localStorage)
- [ ] Breadcrumbs for deep navigation
- [ ] Recent items quick access
- [ ] Favorites/Pinned items
- [ ] Global command palette
- [ ] Bulk actions (multi-select)
- [ ] Advanced filtering options
- [ ] Real-time notifications
- [ ] Collaborative features (comments, sharing)

