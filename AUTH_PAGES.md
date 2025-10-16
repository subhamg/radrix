# Authentication Pages

## Overview

Modern, responsive Login and Signup pages built with Next.js App Router, Tailwind CSS, and shadcn/ui. Follows Supabase-style design with green primary color and dark mode support.

## Files Created

- **`/app/auth/layout.tsx`** - Shared auth layout with header and footer
- **`/app/auth/login/page.tsx`** - Login page
- **`/app/auth/signup/page.tsx`** - Signup page

## Routes

- **Login**: `/auth/login`
- **Signup**: `/auth/signup`

---

## Features

### Auth Layout (`/app/auth/layout.tsx`)

- **Header**: ChainShield logo linking to home
- **Centered Content**: Max width 28rem (448px) for optimal form reading
- **Footer**: Simple copyright notice
- **Responsive**: Vertically centered on all screen sizes
- **Consistent**: Same header/footer styling across auth pages

### Login Page (`/auth/login`)

#### Form Fields

1. **Email** - Standard email input with validation
2. **Password** - Password field with show/hide toggle
   - Eye icon to reveal/hide password
   - "Forgot password?" link (placeholder)

#### Primary Action

- **"Login" Button** - Full width, primary color
- Loading state: Shows "Logging in..." when submitting
- Mock authentication (redirects to `/core/overview` after 1s)

#### OAuth Options

Three OAuth provider buttons (outline variant):

1. **Continue with Google** - Chrome icon
2. **Continue with GitHub** - GitHub icon
3. **Continue with Wallet** - Wallet icon (Web3)

#### Additional Links

- "Don't have an account? Sign up" - Links to signup page
- "Forgot password?" - Placeholder link

### Signup Page (`/auth/signup`)

#### Form Fields

1. **Full Name** - Text input
2. **Email** - Email input with validation
3. **Password** - Password field with:
   - Show/hide toggle
   - Strength hint: "Use 8+ characters with mix of letters, numbers & symbols"
4. **Confirm Password** - Password confirmation with:
   - Show/hide toggle
   - Real-time validation:
     - ✅ Green border + "Passwords match" when matching
     - ❌ Red border + "Passwords do not match" when not matching

#### Primary Action

- **"Sign Up" Button** - Full width, primary color
- Disabled when passwords don't match
- Loading state: Shows "Creating account..." when submitting
- Mock registration (redirects to `/core/overview` after 1s)

#### OAuth Options

Same three providers as login:

1. **Continue with Google**
2. **Continue with GitHub**
3. **Continue with Wallet**

#### Additional Elements

- Terms agreement text: "By signing up, you agree to our Terms of Service and Privacy Policy"
- "Already have an account? Login" link

---

## Design Features

### Supabase-Style Theme

- **Primary Color**: Green (`hsl(142 71% 45%)`)
- **Card Background**: Elevated with subtle shadow
- **Borders**: Subtle border colors from theme
- **Typography**: Clear hierarchy with proper spacing

### Password Show/Hide

- Eye/EyeOff icon toggle
- Positioned at right side of input
- Smooth hover transitions
- Accessible via button click

### Real-Time Validation (Signup)

- Password match indicator
- Color-coded feedback:
  - Success: Green border + checkmark
  - Error: Red border + X icon
- Button disabled until passwords match

### Responsive Design

- **Mobile**: Full-width card with padding
- **Desktop**: Centered 448px max-width card
- **Inputs**: Full width within card
- **Buttons**: Full width, comfortable tap targets

### Hover States

- Links: Color change + underline
- Buttons: Subtle background change
- Icons: Color transition

---

## Integration TODOs

### Supabase Auth Integration

```typescript
// In login/signup handlers:
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

const supabase = createClientComponentClient();

// Login
const { data, error } = await supabase.auth.signInWithPassword({
  email,
  password,
});

// Signup
const { data, error } = await supabase.auth.signUp({
  email,
  password,
  options: {
    data: {
      full_name: name,
    },
  },
});

// OAuth
const { data, error } = await supabase.auth.signInWithOAuth({
  provider: "google", // or 'github'
});
```

### WalletConnect Integration

```typescript
import { useConnect } from "wagmi";

const { connect, connectors } = useConnect();

const handleWalletConnect = () => {
  const connector = connectors.find((c) => c.id === "walletConnect");
  if (connector) {
    connect({ connector });
  }
};
```

### NextAuth Integration

```typescript
import { signIn } from "next-auth/react";

// Email/Password
await signIn("credentials", {
  email,
  password,
  callbackUrl: "/core/overview",
});

// OAuth
await signIn("google", {
  callbackUrl: "/core/overview",
});
```

---

## Mock Behavior

### Current Implementation

All auth actions are mocked with:

- `console.log()` for debugging
- 1-second delay to simulate network request
- Automatic redirect to `/core/overview` on success

### Console Logs

```javascript
// Login
console.log("Login attempt:", { email, password });

// Signup
console.log("Signup attempt:", { name, email, password });

// OAuth
console.log(`OAuth login with ${provider}`);
console.log(`OAuth signup with ${provider}`);

// Wallet
console.log("Connect with Web3 wallet");
```

---

## Component Structure

### Shared Components Used

- `Button` (shadcn/ui) - Primary and outline variants
- `Input` (shadcn/ui) - Text, email, password types
- `Label` (shadcn/ui) - Form labels
- `Card` (shadcn/ui) - Container with header and content
- Lucide icons: `Chrome`, `Github`, `Wallet`, `Eye`, `EyeOff`, `CheckCircle`, `XCircle`, `Shield`

### State Management

```typescript
// Login
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [showPassword, setShowPassword] = useState(false);
const [isLoading, setIsLoading] = useState(false);

// Signup (additional)
const [name, setName] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [showConfirmPassword, setShowConfirmPassword] = useState(false);
```

### Form Validation

- HTML5 validation: `required`, `type="email"`
- Custom validation: Password matching in signup
- Conditional button disabling
- Real-time visual feedback

---

## Accessibility

### Keyboard Navigation

- All inputs focusable with tab
- Form submits on Enter key
- Show/hide password via button (not input overlay)

### ARIA Labels

- Semantic HTML (`<form>`, `<label>`, `<button>`)
- Proper label associations with `htmlFor`
- Button states communicated via text changes

### Screen Readers

- All inputs have labels
- Error messages are visible text
- Loading states announced via button text

---

## Customization

### Change Branding

Update in `/app/auth/layout.tsx`:

```tsx
<Shield className="h-6 w-6 text-primary" />
<span className="text-xl font-bold">Your Brand</span>
```

### Update OAuth Providers

Add/remove buttons in login/signup pages:

```tsx
<Button variant="outline" className="w-full" onClick={() => handleOAuth("provider")}>
  <Icon className="h-4 w-4 mr-2" />
  Continue with Provider
</Button>
```

### Modify Redirects

Change redirect URL after successful auth:

```typescript
router.push("/your/redirect/path");
```

### Add Validation Rules

Extend password validation in signup:

```typescript
const passwordStrength =
  password.length >= 8 && /[0-9]/.test(password) && /[a-zA-Z]/.test(password);
```

---

## Testing Checklist

- [ ] Login form submits with valid credentials
- [ ] Signup form validates password match
- [ ] Show/hide password toggles work
- [ ] OAuth buttons trigger console logs
- [ ] Wallet button triggers console log
- [ ] "Forgot password?" link exists
- [ ] Terms & Privacy links exist
- [ ] Login ↔ Signup navigation works
- [ ] Form validates required fields
- [ ] Responsive on mobile (< 640px)
- [ ] Responsive on tablet (768px)
- [ ] Responsive on desktop (1024px+)
- [ ] Dark mode styling looks good
- [ ] Loading states show correctly
- [ ] Button disabled states work
- [ ] Keyboard navigation functions
- [ ] Password confirmation validates real-time

---

## Future Enhancements

### Security

- [ ] Rate limiting on login attempts
- [ ] CAPTCHA for bot prevention
- [ ] Password strength meter
- [ ] Email verification flow
- [ ] Two-factor authentication (2FA)
- [ ] Session management
- [ ] Secure password reset flow

### UX Improvements

- [ ] Remember me checkbox
- [ ] Social login persistence
- [ ] Error toast notifications
- [ ] Success animations
- [ ] Progressive form disclosure
- [ ] Auto-focus first input
- [ ] Better password strength feedback

### Features

- [ ] Magic link login
- [ ] Biometric authentication
- [ ] Multi-wallet support
- [ ] Account recovery options
- [ ] Login activity tracking
- [ ] Device management

---

## Dependencies

All dependencies already installed:

- `next` - Framework
- `react` - UI library
- `lucide-react` - Icons
- `tailwindcss` - Styling
- shadcn/ui components (Button, Input, Label, Card)

## Notes

- Auth pages are completely separate from dashboard (`/core/*`)
- Auth pages are completely separate from landing page (`/`)
- No authentication logic implemented yet (mocked)
- Ready for Supabase, NextAuth, or custom auth integration
- Follows existing ChainShield design system
- Mobile-first responsive design
- Production-ready UI/UX
