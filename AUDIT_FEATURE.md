# Contract Audit Feature - Documentation

## Overview

The Contract Audit feature provides comprehensive security analysis for smart contracts with a beautiful, Supabase-inspired UI. This feature allows users to submit contracts for analysis and view detailed security reports.

## Components

### 1. AuditForm (`components/core/audit-form.tsx`)

**Purpose**: Input form for contract audit submission

**Features**:

- Contract address input with Ethereum address validation
- Network selection (Ethereum, Polygon, BSC, Arbitrum, Optimism, Avalanche)
- Optional code textarea for direct source code submission
- Loading state with spinner
- Form validation and clear functionality

**Props**:

```typescript
interface AuditFormProps {
  onSubmit: (data: { address: string; code?: string; network: string }) => void;
  isLoading?: boolean;
}
```

### 2. AuditReport (`components/core/audit-report.tsx`)

**Purpose**: Display comprehensive audit results

**Features**:

- Risk score with color-coded progress bar (0-100)
- Issue breakdown by severity (Critical, High, Medium, Low)
- Detailed issue cards with:
  - Title and description
  - Line numbers (if available)
  - Recommendations
- Gas optimization suggestions
- Best practices compliance
- Loading skeleton state

**Props**:

```typescript
interface AuditReportProps {
  data?: AuditReportData;
  isLoading?: boolean;
}
```

### 3. Updated Audit Page (`app/core/audit/page.tsx`)

**Features**:

- Run Contract Audit section (AuditForm)
- Dynamic Audit Report display
- Past Audits table with:
  - Date, Contract, Network, Risk Score, Status
  - View Report action button
- Collapsible Event Logs section
- State management for audit workflow

## Data Structure

### Mock Data (`lib/mock-data.ts`)

**mockPastAudits**: Historical audit records

```typescript
{
  id: string;
  date: string;
  contractName: string;
  contractAddress: string;
  network: string;
  riskScore: number;
  status: "completed" | "in-progress" | "failed";
}
```

**mockAuditReport**: Detailed audit result

```typescript
{
  contractAddress: string;
  network: string;
  timestamp: string;
  riskScore: number;
  totalIssues: number;
  issues: {
    critical: Issue[];
    high: Issue[];
    medium: Issue[];
    low: Issue[];
  };
  gasOptimization: {
    score: number;
    suggestions: string[];
  };
  bestPractices: {
    score: number;
    findings: string[];
  };
}
```

## UI Components Added

### Alert (`components/ui/alert.tsx`)

- Variants: default, destructive, success, warning
- Used for displaying issues in the audit report

### Progress (`components/ui/progress.tsx`)

- Linear progress bar
- Used for risk score and optimization scores

### Select (`components/ui/select.tsx`)

- Dropdown selection
- Used for network selection

### Textarea (`components/ui/textarea.tsx`)

- Multi-line text input
- Used for contract code submission

## Design Language

### Color Coding by Severity

- **Critical**: Red (`destructive` variant)
  - Risk Score 70-100
  - XCircle icon
- **High**: Orange/Amber (`warning` variant)
  - Risk Score 40-69
  - AlertTriangle icon
- **Medium**: Yellow
  - AlertTriangle icon
- **Low**: Green/Gray (`secondary` variant)
  - Risk Score 0-39
  - CheckCircle icon

### Icons Used (Lucide React)

- `Shield`: Audit security
- `AlertTriangle`: Warnings
- `CheckCircle`: Success/Low risk
- `XCircle`: Critical issues
- `TrendingUp`: Gas optimization
- `FileCode`: Best practices
- `Loader2`: Loading state
- `Eye`: View report
- `Download`: Export functionality
- `Filter`: Log filtering

## User Flow

1. **Submit Audit**
   - Enter contract address (required)
   - Select network (required)
   - Optionally paste source code
   - Click "Run Audit"

2. **Processing**
   - Form shows loading state with spinner
   - Simulated 3-second delay (TODO: Replace with real API)

3. **View Results**
   - Risk score overview with progress bar
   - Issues grouped by severity
   - Each issue shows:
     - Title and description
     - Line number (if available)
     - Recommendation
   - Gas optimization suggestions
   - Best practices findings

4. **Past Audits**
   - Table of historical audits
   - Click "View Report" to reload results
   - Export history option

5. **Event Logs** (Optional)
   - Toggle visibility
   - Filter by date and status
   - View transaction events

## Backend Integration (TODO)

Current implementation uses mock data with a simulated delay. To integrate with a real backend:

### 1. Replace Mock API Call

In `app/core/audit/page.tsx`, update the `handleRunAudit` function:

```typescript
const handleRunAudit = async (data: { address: string; code?: string; network: string }) => {
  setIsAuditing(true);
  setAuditResult(null);

  try {
    // TODO: Replace with real API call
    const response = await fetch("/api/audit/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    setAuditResult(result);
  } catch (error) {
    console.error("Audit failed:", error);
    // Handle error state
  } finally {
    setIsAuditing(false);
  }
};
```

### 2. API Endpoints Needed

- `POST /api/audit/run` - Submit contract for audit
- `GET /api/audit/history` - Fetch past audits
- `GET /api/audit/report/:id` - Get specific audit report
- `GET /api/audit/logs` - Fetch event logs with filters

### 3. Real-time Updates

Consider using WebSockets or polling for long-running audits:

```typescript
// WebSocket example
const ws = new WebSocket("wss://api.chainshield.io/audit/stream");
ws.onmessage = (event) => {
  const update = JSON.parse(event.data);
  // Update progress or results
};
```

## Customization

### Adjust Risk Score Thresholds

In `components/core/audit-report.tsx`, modify the `getRiskColor` and `getRiskLevel` functions:

```typescript
const getRiskColor = (score: number) => {
  if (score >= 80) return "text-destructive"; // Very high risk
  if (score >= 60) return "text-warning"; // High risk
  if (score >= 30) return "text-yellow-600"; // Medium risk
  return "text-success"; // Low risk
};
```

### Add More Networks

In `components/core/audit-form.tsx`, add options to the network select:

```typescript
<option value="your-network">Your Network</option>
```

### Customize Issue Display

Modify the `severityConfig` object in `audit-report.tsx` to change colors, icons, or styles for different severity levels.

## Accessibility

- ✅ Form validation with HTML5 pattern matching
- ✅ Required field indicators
- ✅ Loading states with appropriate ARIA labels
- ✅ Keyboard navigation support
- ✅ Color-coded with text labels (not color-only)
- ✅ Responsive design for mobile/tablet/desktop

## Performance Considerations

- Components use client-side rendering (`"use client"`) for interactivity
- Large issue lists are rendered efficiently with React keys
- Skeleton loading states prevent layout shifts
- Form validation is client-side for immediate feedback

## Future Enhancements

1. **Real-time Progress**: WebSocket integration for live audit updates
2. **Export Options**: PDF/CSV export of audit reports
3. **Comparison View**: Compare multiple audit reports side-by-side
4. **Scheduled Audits**: Automatic periodic audits
5. **Notifications**: Email/webhook alerts when audit completes
6. **Code Highlighting**: Syntax highlighting in issue descriptions
7. **Fix Suggestions**: Interactive code suggestions with diff view
8. **Integration**: GitHub/GitLab integration for CI/CD pipelines

## Testing Checklist

- [ ] Form validation (invalid addresses, required fields)
- [ ] Loading states display correctly
- [ ] Risk score colors match severity
- [ ] Past audits table loads and displays
- [ ] View Report button loads correct audit
- [ ] Event logs toggle works
- [ ] Responsive on mobile/tablet/desktop
- [ ] Dark/light mode compatibility
- [ ] Long contract addresses truncate properly
- [ ] Empty states handled gracefully

---

**Note**: This feature is currently using mock data. See the "Backend Integration" section above for instructions on connecting to a real audit service.
