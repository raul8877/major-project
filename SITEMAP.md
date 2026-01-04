# 🗺️ Application Sitemap

## Route Structure

```
/
├── / (Landing Page)
│   ├── Hero Section
│   ├── Features Overview
│   ├── Benefits
│   ├── User Roles
│   └── CTA Buttons → Login/Verify
│
├── /manufacturer/
│   ├── /login
│   │   └── Manufacturer Login Form
│   │
│   ├── /dashboard
│   │   ├── Analytics Cards
│   │   ├── Create Product Button
│   │   └── Products Table
│   │
│   ├── /create-product
│   │   ├── Product Information Form
│   │   ├── Batch & Serial Numbers
│   │   ├── Manufacturing Details
│   │   └── Submit → Generate QR
│   │
│   └── /qr-code/:productId
│       ├── QR Code Display
│       ├── Product Details
│       ├── Blockchain Data
│       ├── Download Options
│       └── Print Button
│
├── /distributor/
│   ├── /login
│   │   └── Distributor Login Form
│   │
│   ├── /dashboard
│   │   ├── Analytics Cards
│   │   ├── Quick Actions
│   │   └── Products Table
│   │
│   ├── /transfer
│   │   ├── QR Scanner
│   │   ├── Manual Entry Form
│   │   ├── From/To Addresses
│   │   └── Transfer Button
│   │
│   └── /history/:productId
│       ├── Product Details Card
│       ├── Current Owner
│       ├── Ownership Timeline
│       └── Blockchain Verification
│
└── /verify (Customer)
    ├── / (Scan QR Page)
    │   ├── QR Scanner
    │   ├── Manual Entry Option
    │   └── Why Verify Info
    │
    └── /result
        ├── Verification Status (Genuine/Fake)
        ├── Product Details
        ├── Manufacturer Info
        ├── Current Owner
        ├── Ownership History
        └── Blockchain Link
```

---

## User Journey Maps

### 👨‍🏭 Manufacturer Journey

```
1. Landing Page (/)
   ↓ Click "Manufacturer Login"

2. Login Page (/manufacturer/login)
   ↓ Enter credentials & Submit
   
3. Dashboard (/manufacturer/dashboard)
   ↓ Click "Create New Product"
   
4. Create Product (/manufacturer/create-product)
   ↓ Fill form & Submit
   
5. QR Code Display (/manufacturer/qr-code/:id)
   ↓ Download/Print QR Code
   
6. Back to Dashboard
   └─ View all products in table
```

**Key Actions:**
- ✅ Register products
- ✅ Generate QR codes
- ✅ View analytics
- ✅ Download/print QR codes

---

### 🚚 Distributor Journey

```
1. Landing Page (/)
   ↓ Click "Distributor Login"

2. Login Page (/distributor/login)
   ↓ Enter credentials & Submit
   
3. Dashboard (/distributor/dashboard)
   ↓ Click "Transfer Ownership"
   
4. Transfer Page (/distributor/transfer)
   ↓ Scan QR or Enter Product ID
   
5. Fill Transfer Form
   ↓ Enter From/To Addresses
   ↓ Submit Transfer
   
6. Product History (/distributor/history/:id)
   └─ View ownership timeline
```

**Key Actions:**
- ✅ Scan QR codes
- ✅ Transfer ownership
- ✅ Track products
- ✅ View history

---

### 👤 Customer Journey

```
1. Landing Page (/)
   ↓ Click "Verify Product"

2. Scan QR Page (/verify)
   ↓ Choose: Scan QR or Manual Entry
   
3a. Camera QR Scan
    ↓ Point camera at QR code
    └─ Auto-scan & redirect
    
3b. Manual Entry
    ↓ Enter Product ID
    └─ Click "Verify Product"
    
4. Verification Result (/verify/result)
   ├─ ✅ GENUINE → Green success UI
   │   ├─ Product details
   │   ├─ Manufacturer info
   │   ├─ Ownership history
   │   └─ Blockchain verification
   │
   └─ ❌ FAKE → Red warning UI
       └─ Warning message
```

**Key Actions:**
- ✅ Scan QR codes
- ✅ Verify authenticity
- ✅ View product info
- ✅ Check ownership

---

## Page Layouts

### Landing Page Layout
```
┌─────────────────────────────────────┐
│ Header: Logo | Verify Product       │
├─────────────────────────────────────┤
│                                     │
│        HERO SECTION                 │
│   Blockchain Product Verification   │
│   [Manufacturer] [Distributor] [Verify] │
│                                     │
├─────────────────────────────────────┤
│       HOW IT WORKS                  │
│   [Register] [Secure] [Verify]      │
├─────────────────────────────────────┤
│       KEY BENEFITS                  │
│   [✓] Anti-Counterfeit              │
│   [✓] Supply Chain Transparency     │
│   [✓] Brand Trust                   │
├─────────────────────────────────────┤
│       USER ROLES                    │
│   [Manufacturer] [Distributor] [Customer] │
├─────────────────────────────────────┤
│ Footer: © 2025 VerifyChain          │
└─────────────────────────────────────┘
```

### Dashboard Layout (Manufacturer/Distributor)
```
┌───────────┬─────────────────────────┐
│           │ Header: Dashboard Title │
│  Sidebar  ├─────────────────────────┤
│           │                         │
│  [Home]   │   Analytics Cards       │
│  [Products]│   ┌───┬───┬───┬───┐   │
│  [Analytics]│   │ 📦│ 💰│ 📈│ ⚠️│   │
│  [Settings]│   └───┴───┴───┴───┘   │
│           │                         │
│  ────────│                         │
│           │   Quick Actions         │
│  User     │   [+ Create] [Scan]     │
│  Profile  │                         │
│           │   Products Table        │
│  [Logout] │   ┌─────────────────┐  │
│           │   │ ID │ Name │ ... │  │
│           │   ├─────────────────┤  │
│           │   │ ... data rows ..│  │
│           │   └─────────────────┘  │
└───────────┴─────────────────────────┘
```

### Verification Result Layout
```
┌─────────────────────────────────────┐
│ Header: Logo | Scan Another         │
├─────────────────────────────────────┤
│                                     │
│   ┌───────────────────────────┐    │
│   │ ✅ GENUINE PRODUCT         │    │
│   │ Verified on Blockchain    │    │
│   └───────────────────────────┘    │
│                                     │
│   Product Details Card              │
│   ┌─────────────────────────┐      │
│   │ Name: Premium Headphones│      │
│   │ Batch: BATCH-2025-001   │      │
│   │ ...                     │      │
│   └─────────────────────────┘      │
│                                     │
│   Manufacturer Info Card            │
│   ┌─────────────────────────┐      │
│   │ Name: TechAudio Inc.    │      │
│   │ Location: SF, CA        │      │
│   └─────────────────────────┘      │
│                                     │
│   Ownership History                 │
│   ┌─────────────────────────┐      │
│   │ ● Manufactured → ...    │      │
│   │ ● Transferred  → ...    │      │
│   │ ● Current Owner → ...   │      │
│   └─────────────────────────┘      │
│                                     │
│   [Verify Another] [Home]           │
│                                     │
├─────────────────────────────────────┤
│ Footer                              │
└─────────────────────────────────────┘
```

---

## Navigation Flow

### Primary Navigation
- **Landing** → Login pages or Verify
- **Manufacturer Dashboard** → Create Product, View QR
- **Distributor Dashboard** → Transfer, View History
- **Verify** → Verification Result

### Secondary Navigation
- All pages have "Back" buttons
- Dashboards have sidebar navigation
- Breadcrumbs on detail pages
- Logo always links to home

### Mobile Navigation
- Hamburger menu for sidebar
- Bottom navigation bar (optional)
- Swipe gestures
- Full-screen modals

---

## Color-Coded Routes

- 🟢 **Green (Teal)** - Manufacturer routes
- 🔵 **Blue** - Distributor routes  
- 🟣 **Purple** - Customer routes
- ⚪ **White/Gray** - Public/Landing

---

## Authentication Gates

### Protected Routes
```
/manufacturer/dashboard     → Requires auth
/manufacturer/create-product → Requires auth
/manufacturer/qr-code/:id   → Requires auth

/distributor/dashboard      → Requires auth
/distributor/transfer       → Requires auth
/distributor/history/:id    → Requires auth
```

### Public Routes
```
/                          → Public
/manufacturer/login        → Public
/distributor/login         → Public
/verify                    → Public
/verify/result             → Public
```

**Redirect Logic:**
- If not authenticated → Redirect to login
- If already logged in → Redirect to dashboard

---

## Search & Filter (Future Enhancement)

Potential additions:
- Search products by ID, name, batch
- Filter by date range
- Filter by status
- Sort by various fields

---

This sitemap provides a complete overview of the application structure. All routes are implemented and functional.
