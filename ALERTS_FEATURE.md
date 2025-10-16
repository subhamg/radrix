# Alerts Feature - Complete Documentation

## ✅ Implementation Complete

The `/core/alerts` page now has fully functional "Create Rule" and rule management features with proper state management and CRUD operations.

---

## 📁 Files Created/Modified

### New Files

1. **`/lib/types/alert.ts`**
   - AlertRule interface with full type definitions
   - SEVERITY_OPTIONS and CONDITION_TYPES constants
   - Helper functions for severity variants and formatting

2. **`/components/core/create-alert-dialog.tsx`**
   - Dialog for creating and editing alert rules
   - Dynamic form with conditional placeholders
   - Delivery channel checkboxes

### Modified Files

1. **`/app/core/alerts/page.tsx`**
   - Added useState for rule management
   - Integrated Create/Edit dialog
   - CRUD operations (Create, Read, Update, Delete)
   - Enhanced table with Edit/Delete actions
   - Recent Alerts section with TODO comment

---

## 🎯 Features Implemented

### 1. Create Alert Rule Dialog

**Trigger:** Click "Create Rule" button in page header

**Form Fields:**

- ✅ Rule Name (text input, required)
- ✅ Severity (select: Critical, High, Medium, Low)
- ✅ Condition Type (select: Large Withdrawal, Failed Transactions, Contract Pause, Custom)
- ✅ Condition Threshold (text input with dynamic placeholder, required)
- ✅ Delivery Channels (checkboxes: Email, Slack, Telegram, Webhook)

**Dynamic Placeholders:**

- Large Withdrawal → "e.g. > 100 ETH"
- Failed Transactions → "e.g. > 10 tx in 5min"
- Contract Pause → "Paused = true"
- Custom → "Enter custom condition"

**Behavior:**

- On submit: Creates new rule with unique ID, enabled by default
- Form validation ensures at least one delivery channel
- Dialog closes after successful creation

---

### 2. Edit Alert Rule

**Trigger:** Click Edit icon (✏️) in rule table row

**Behavior:**

- Opens same dialog pre-filled with rule data
- Title changes to "Edit Alert Rule"
- Save button shows "Save Changes"
- Updates rule in state on save

---

### 3. Delete Alert Rule

**Trigger:** Click Delete icon (🗑️) in rule table row

**Behavior:**

- Browser confirmation dialog
- Removes rule from state on confirmation
- No undo (mock implementation)

---

### 4. Toggle Rule Status

**Trigger:** Switch toggle in "Enabled" column

**Behavior:**

- Instantly enables/disables rule
- Updates state immediately
- Visual feedback via Switch component

---

### 5. Enhanced Table Display

**Columns:**

- **Rule Name** - Name + delivery channel badges below
- **Severity** - Color-coded badge
- **Conditions** - Condition type + threshold
- **Enabled** - Toggle switch
- **Actions** - Edit and Delete buttons

**Severity Badge Colors:**

- 🔴 Critical → Red (destructive variant)
- 🟠 High → Orange (warning variant)
- 🟡 Medium → Yellow (warning variant)
- 🟢 Low → Gray (secondary variant)

**Delivery Channel Badges:**

- Small outline badges under rule name
- Shows: Email, Slack, Telegram, Webhook (only enabled ones)

---

## 📊 AlertRule Interface

```typescript
interface AlertRule {
  id: string;
  name: string;
  severity: "critical" | "high" | "medium" | "low";
  conditionType: "large-withdrawal" | "failed-transactions" | "contract-pause" | "custom";
  conditionThreshold: string;
  enabled: boolean;
  deliveryChannels: {
    email: boolean;
    slack: boolean;
    telegram: boolean;
    webhook: boolean;
  };
}
```

---

## 🔄 State Management

**Local State (useState):**

```typescript
const [alertRules, setAlertRules] = useState<AlertRule[]>(initialAlertRules);
const [dialogOpen, setDialogOpen] = useState(false);
const [editingRule, setEditingRule] = useState<AlertRule | null>(null);
```

**CRUD Operations:**

- `handleCreateRule()` - Opens dialog for new rule
- `handleEditRule(rule)` - Opens dialog with rule data
- `handleSaveRule(ruleData)` - Creates or updates rule
- `handleToggleEnabled(ruleId)` - Toggles enabled status
- `handleDeleteRule(ruleId)` - Removes rule with confirmation

---

## 🎨 UI/UX Features

### Design Consistency

- ✅ Rounded-2xl dialogs
- ✅ Supabase-like styling
- ✅ Smooth animations
- ✅ Color-coded severity badges
- ✅ Delivery channel badges

### Accessibility

- ✅ Form validation (required fields marked with \*)
- ✅ Keyboard navigation
- ✅ Confirmation for destructive actions
- ✅ Descriptive labels and helper text

### Responsive

- ✅ Mobile-friendly dialogs
- ✅ Responsive grid layouts
- ✅ Touch-friendly controls

---

## 🚀 User Flow

### Creating an Alert Rule

1. Click "Create Rule" button
2. Dialog opens with empty form
3. Fill in required fields:
   - Rule name
   - Severity level
   - Condition type
   - Threshold value
   - At least one delivery channel
4. Click "Create Rule"
5. Rule appears in table with enabled status
6. Dialog closes automatically

### Editing an Alert Rule

1. Click Edit icon (✏️) on any rule row
2. Dialog opens pre-filled with rule data
3. Modify any fields
4. Click "Save Changes"
5. Rule updates in table
6. Dialog closes

### Deleting an Alert Rule

1. Click Delete icon (🗑️) on any rule row
2. Confirmation dialog appears
3. Click "OK" to confirm
4. Rule removed from table

### Toggling Rule Status

1. Click switch in "Enabled" column
2. Rule status toggles immediately
3. Visual feedback via switch state

---

## 💡 Mock Data

**Initial Alert Rules (3):**

1. **Large Withdrawal Alert**
   - Severity: Critical
   - Condition: Amount > 100 ETH
   - Channels: Email + Slack
   - Status: Enabled

2. **Failed Transaction Spike**
   - Severity: High
   - Condition: Failed txs > 10 in 5min
   - Channels: Email + Webhook
   - Status: Enabled

3. **Contract Pause Event**
   - Severity: Medium
   - Condition: Paused = true
   - Channels: Email only
   - Status: Disabled

**Recent Alerts (3 mock entries):**

- Critical: Large Withdrawal (2 hours ago)
- High: Transaction Failure (5 hours ago)
- Medium: Contract Paused (1 day ago)

---

## 🔧 Backend Integration (TODO)

### Current Implementation

- Uses local React state (`useState`)
- Data persists only during session
- Mock recent alerts

### Future Backend API

**Endpoints Needed:**

```typescript
// List all alert rules
GET /api/alerts/rules
Response: AlertRule[]

// Create alert rule
POST /api/alerts/rules
Body: Omit<AlertRule, "id">
Response: AlertRule

// Update alert rule
PATCH /api/alerts/rules/:id
Body: Partial<AlertRule>
Response: AlertRule

// Delete alert rule
DELETE /api/alerts/rules/:id
Response: { success: boolean }

// Toggle alert rule
POST /api/alerts/rules/:id/toggle
Response: AlertRule

// Get recent alerts
GET /api/alerts/recent
Response: Alert[]
```

**Integration Points:**

1. **Page Load:**

```typescript
useEffect(() => {
  fetch("/api/alerts/rules")
    .then((res) => res.json())
    .then(setAlertRules);
}, []);
```

2. **Create Rule:**

```typescript
const handleSaveRule = async (ruleData) => {
  if ("id" in ruleData) {
    // Update
    await fetch(`/api/alerts/rules/${ruleData.id}`, {
      method: "PATCH",
      body: JSON.stringify(ruleData),
    });
  } else {
    // Create
    const response = await fetch("/api/alerts/rules", {
      method: "POST",
      body: JSON.stringify(ruleData),
    });
    const newRule = await response.json();
    setAlertRules([...alertRules, newRule]);
  }
};
```

3. **Real-time Alerts:**

```typescript
// WebSocket for live alert updates
const ws = new WebSocket("wss://api.chainshield.io/alerts/stream");
ws.onmessage = (event) => {
  const alert = JSON.parse(event.data);
  // Add to recent alerts list
};
```

---

## 🎨 Component Showcase

### CreateAlertDialog

**Props:**

```typescript
interface CreateAlertDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (rule: Omit<AlertRule, "id"> | AlertRule) => void;
  editingRule?: AlertRule | null;
}
```

**Usage:**

```tsx
<CreateAlertDialog
  open={dialogOpen}
  onOpenChange={setDialogOpen}
  onSave={handleSaveRule}
  editingRule={editingRule}
/>
```

**Features:**

- Dual mode: Create or Edit
- Dynamic placeholders based on condition type
- Form validation
- Delivery channel selection
- Reset on close

---

## ✨ Key Highlights

1. **Fully Functional** - Complete CRUD operations
2. **Type-Safe** - Full TypeScript with AlertRule interface
3. **Dual-Purpose Dialog** - Same component for create/edit
4. **Color-Coded** - Severity badges match threat level
5. **Delivery Channels** - Multiple notification options
6. **Accessible** - Form validation, confirmations
7. **Responsive** - Works on all screen sizes
8. **Future-Ready** - Easy API integration

---

## 📝 Testing Checklist

- [x] Create Rule dialog opens and closes
- [x] Form validation works (required fields)
- [x] New rule appears in table after creation
- [x] Edit dialog opens with correct rule data
- [x] Edit saves and updates table
- [x] Delete confirmation works
- [x] Rule removed after deletion
- [x] Toggle switch works
- [x] Severity badges show correct colors
- [x] Delivery channel badges display
- [x] Empty state displays when no rules
- [x] Stats cards update dynamically
- [x] Recent Alerts section shows mock data
- [x] TODO comment present
- [x] Mobile responsive
- [x] Dark/light mode compatible

---

## 🚀 Next Steps

### Priority Enhancements

1. **Alert History Page** (`/core/alerts/[id]`)
   - View individual alert rule details
   - History of triggered alerts
   - Performance metrics

2. **Real-time Monitoring**
   - WebSocket integration for live alerts
   - Push notifications
   - Alert sound/visual indicators

3. **Advanced Conditions**
   - Condition builder UI
   - Multiple conditions (AND/OR logic)
   - Time-based conditions

4. **Alert Templates**
   - Pre-configured rule templates
   - Quick setup for common scenarios
   - Import/export rules

5. **Analytics Dashboard**
   - Alert frequency charts
   - Response time metrics
   - False positive tracking

---

## 💡 Helper Functions

### getSeverityVariant()

Converts severity to Badge variant:

```typescript
getSeverityVariant("critical"); // "destructive"
getSeverityVariant("high"); // "warning"
getSeverityVariant("medium"); // "warning"
getSeverityVariant("low"); // "secondary"
```

### formatConditionType()

Converts condition type to display label:

```typescript
formatConditionType("large-withdrawal"); // "Large Withdrawal"
formatConditionType("failed-transactions"); // "Failed Transactions"
```

---

**Status:** ✅ Complete  
**Last Updated:** October 3, 2025  
**Version:** 1.0.0
