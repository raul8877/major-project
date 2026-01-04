# 📦 Component Documentation

This document provides detailed information about all reusable components in the project.

---

## 🎨 UI Components

### Button

**Location:** `src/components/Button.jsx`

A versatile button component with multiple variants and states.

**Props:**
- `variant` (string): 'primary' | 'secondary' | 'outline' | 'danger'
- `size` (string): 'sm' | 'md' | 'lg'
- `loading` (boolean): Show loading spinner
- `disabled` (boolean): Disable button
- `type` (string): 'button' | 'submit' | 'reset'
- `className` (string): Additional CSS classes
- `children` (ReactNode): Button content

**Usage:**
```jsx
import Button from '@/components/Button';

<Button variant="primary" size="lg" loading={isLoading}>
  Submit
</Button>
```

---

### Input

**Location:** `src/components/Input.jsx`

Text input with label, error state, and icon support.

**Props:**
- `label` (string): Input label
- `error` (string): Error message
- `type` (string): Input type (text, email, password, etc.)
- `icon` (Component): Lucide icon component
- `required` (boolean): Required field indicator
- `className` (string): Additional CSS classes

**Usage:**
```jsx
import Input from '@/components/Input';
import { Mail } from 'lucide-react';

<Input
  label="Email Address"
  type="email"
  icon={Mail}
  error={errors.email}
  required
/>
```

---

### Card

**Location:** `src/components/Card.jsx`

Container component with shadow and rounded corners.

**Props:**
- `children` (ReactNode): Card content
- `className` (string): Additional CSS classes
- `hover` (boolean): Enable hover effect

**Usage:**
```jsx
import Card from '@/components/Card';

<Card hover>
  <h3>Card Title</h3>
  <p>Card content...</p>
</Card>
```

---

### Alert

**Location:** `src/components/Alert.jsx`

Alert/notification component with different types.

**Props:**
- `type` (string): 'success' | 'error' | 'warning' | 'info'
- `title` (string): Alert title
- `message` (string): Alert message
- `onClose` (function): Close handler
- `className` (string): Additional CSS classes

**Usage:**
```jsx
import Alert from '@/components/Alert';

<Alert
  type="success"
  title="Success!"
  message="Product created successfully"
  onClose={() => setAlert(null)}
/>
```

---

### Badge

**Location:** `src/components/Badge.jsx`

Status badge with automatic color coding.

**Props:**
- `status` (string): Status text (active, pending, verified, etc.)
- `className` (string): Additional CSS classes

**Usage:**
```jsx
import Badge from '@/components/Badge';

<Badge status="active" />
<Badge status="pending" />
```

---

### Spinner

**Location:** `src/components/Spinner.jsx`

Loading spinner with optional message.

**Props:**
- `size` (string): 'sm' | 'md' | 'lg' | 'xl'
- `message` (string): Loading message

**Usage:**
```jsx
import Spinner from '@/components/Spinner';

<Spinner size="lg" message="Loading..." />
```

---

### Modal

**Location:** `src/components/Modal.jsx`

Modal dialog component with backdrop.

**Props:**
- `isOpen` (boolean): Modal open state
- `onClose` (function): Close handler
- `title` (string): Modal title
- `size` (string): 'sm' | 'md' | 'lg' | 'xl'
- `children` (ReactNode): Modal content

**Usage:**
```jsx
import Modal from '@/components/Modal';

<Modal
  isOpen={showModal}
  onClose={() => setShowModal(false)}
  title="Confirm Action"
  size="md"
>
  <p>Are you sure?</p>
</Modal>
```

---

## 🏗️ Layout Components

### DashboardLayout

**Location:** `src/components/DashboardLayout.jsx`

Dashboard layout with sidebar navigation.

**Props:**
- `children` (ReactNode): Page content
- `userRole` (string): 'manufacturer' | 'distributor'
- `user` (object): User data { name, email }

**Features:**
- Responsive sidebar (collapsible on mobile)
- Navigation menu with icons
- User profile section
- Logout functionality

**Usage:**
```jsx
import DashboardLayout from '@/components/DashboardLayout';

<DashboardLayout userRole="manufacturer" user={user}>
  <h1>Dashboard Content</h1>
</DashboardLayout>
```

---

## 📱 QR Code Components

### QRCodeGenerator

**Location:** `src/components/QRCodeGenerator.jsx`

Generate and display QR codes with download capability.

**Props:**
- `data` (object): Data to encode { productId, productHash, manufacturerSignature }
- `size` (number): QR code size in pixels (default: 300)

**Features:**
- Generates QR code from JSON data
- Download as PNG
- Copy data to clipboard

**Usage:**
```jsx
import QRCodeGenerator from '@/components/QRCodeGenerator';

const qrData = {
  productId: '0x123...',
  productHash: '0xabc...',
  manufacturerSignature: '0xdef...'
};

<QRCodeGenerator data={qrData} size={300} />
```

**Important:** Frontend only generates QR codes. Backend provides the hash and signature.

---

### QRScanner

**Location:** `src/components/QRScanner.jsx`

Camera-based QR code scanner.

**Props:**
- `onScan` (function): Callback when QR is scanned successfully
- `onError` (function): Callback when scan fails

**Features:**
- Uses device camera
- Automatically parses JSON data
- Handles plain text fallback
- Start/stop scanning controls

**Usage:**
```jsx
import QRScanner from '@/components/QRScanner';

<QRScanner
  onScan={(data) => {
    console.log('Scanned:', data);
    // data = { productId, productHash, manufacturerSignature }
  }}
  onError={(error) => {
    console.error('Scan error:', error);
  }}
/>
```

**Requirements:**
- HTTPS or localhost (camera requires secure context)
- Camera permissions granted
- Supported browser (Chrome, Firefox, Safari)

---

## 🔧 Utility Functions

### helpers.js

**Location:** `src/utils/helpers.js`

Collection of utility functions.

#### Date Formatting

```javascript
import { formatDate, formatDateTime } from '@/utils/helpers';

formatDate('2025-01-15') // "January 15, 2025"
formatDateTime('2025-01-15T10:30:00Z') // "Jan 15, 2025, 10:30 AM"
```

#### Address Utilities

```javascript
import { shortenAddress } from '@/utils/helpers';

shortenAddress('0x1234567890abcdef1234567890abcdef12345678')
// "0x1234...5678"

shortenAddress('0x1234567890abcdef', 6)
// "0x123456...cdef"
```

#### Clipboard

```javascript
import { copyToClipboard } from '@/utils/helpers';

const success = await copyToClipboard('Text to copy');
if (success) {
  console.log('Copied!');
}
```

#### File Download

```javascript
import { downloadFile } from '@/utils/helpers';

downloadFile(
  JSON.stringify(data),
  'product-data.json',
  'application/json'
);
```

#### Validation

```javascript
import { isValidEmail, isValidWalletAddress } from '@/utils/helpers';

isValidEmail('user@example.com') // true
isValidWalletAddress('0x1234...') // true/false
```

#### Status Colors

```javascript
import { getStatusColor } from '@/utils/helpers';

getStatusColor('active') // "text-green-600 bg-green-100"
getStatusColor('pending') // "text-yellow-600 bg-yellow-100"
```

#### Other Utilities

```javascript
import { generateId, debounce } from '@/utils/helpers';

const uniqueId = generateId(); // "1234567890-abc123"

const debouncedFn = debounce(() => {
  console.log('Called after 500ms');
}, 500);
```

---

## 🌐 API Service

### api.js

**Location:** `src/services/api.js`

Centralized API service with axios.

#### Configuration

```javascript
// Base URL from environment
const BASE_URL = process.env.VITE_API_URL || 'http://localhost:5000/api';

// Axios instance with interceptors
// - Auto-adds auth token
// - Handles 401 (token expired)
// - Logs errors
```

#### Manufacturer APIs

```javascript
import {
  manufacturerLogin,
  createProduct,
  getManufacturerProducts,
  getProductDetails,
  getManufacturerAnalytics
} from '@/services/api';

// Login
const response = await manufacturerLogin({ email, password });

// Create product (backend handles hashing & signing)
const product = await createProduct({
  name: 'Product Name',
  batchNumber: 'BATCH-001',
  serialNumber: 'SN-123',
  manufacturingDate: '2025-01-15',
  qualityStatus: 'passed'
});

// Get products
const products = await getManufacturerProducts();

// Get product details
const product = await getProductDetails(productId);

// Get analytics
const analytics = await getManufacturerAnalytics();
```

#### Distributor APIs

```javascript
import {
  distributorLogin,
  transferOwnership,
  getProductHistory,
  getDistributorProducts,
  getDistributorAnalytics
} from '@/services/api';

// Login
const response = await distributorLogin({ email, password });

// Transfer ownership (backend handles blockchain)
const result = await transferOwnership({
  productId: '0x123...',
  fromAddress: '0xabc...',
  toAddress: '0xdef...'
});

// Get product history
const history = await getProductHistory(productId);

// Get products
const products = await getDistributorProducts();

// Get analytics
const analytics = await getDistributorAnalytics();
```

#### Customer APIs

```javascript
import {
  verifyProduct,
  verifyProductWithQR
} from '@/services/api';

// Simple verification
const result = await verifyProduct(productId);

// Full QR verification
const result = await verifyProductWithQR({
  productId: '0x123...',
  productHash: '0xabc...',
  manufacturerSignature: '0xdef...'
});

// Response:
// {
//   isGenuine: true,
//   product: { ... },
//   manufacturer: { ... },
//   owner: '0x...',
//   history: [ ... ],
//   transactionHash: '0x...'
// }
```

#### Error Handling

```javascript
try {
  const result = await someApiCall();
} catch (error) {
  if (error.response) {
    // API returned error
    console.error(error.response.data.message);
  } else if (error.request) {
    // No response received
    console.error('Network error');
  } else {
    // Other error
    console.error(error.message);
  }
}
```

---

## 🎨 Styling Guidelines

### Tailwind Classes

Common patterns used throughout the project:

**Spacing:**
```jsx
<div className="p-4">      {/* Padding all sides */}
<div className="px-6 py-4"> {/* Horizontal & vertical */}
<div className="space-y-4">  {/* Vertical spacing between children */}
```

**Layout:**
```jsx
<div className="flex items-center justify-between">
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
```

**Colors:**
```jsx
<div className="bg-teal-500 text-white">
<div className="text-gray-600 bg-gray-50">
```

**Hover & Transitions:**
```jsx
<button className="hover:bg-teal-600 transition-colors">
<div className="hover:shadow-card-hover transition-shadow">
```

**Responsive:**
```jsx
<div className="text-sm md:text-base lg:text-lg">
<div className="hidden md:block">        {/* Hide on mobile */}
<div className="block md:hidden">        {/* Show only on mobile */}
```

### Custom Classes

Defined in `tailwind.config.js`:

```javascript
colors: {
  primary: { ... },
  teal: { ... }
}

boxShadow: {
  'card': '...',
  'card-hover': '...'
}
```

Usage:
```jsx
<div className="bg-primary-500 shadow-card">
```

---

## 🔐 Authentication Flow

### Login Process

1. User submits credentials
2. Frontend calls login API
3. Backend validates and returns JWT token
4. Frontend stores token in localStorage
5. Token included in all subsequent requests

**Implementation:**
```javascript
// Login
const response = await manufacturerLogin({ email, password });
localStorage.setItem('authToken', response.token);
localStorage.setItem('user', JSON.stringify(response.user));

// Auto-include token in requests (api.js interceptor)
config.headers.Authorization = `Bearer ${token}`;

// Logout
localStorage.removeItem('authToken');
localStorage.removeItem('user');
navigate('/manufacturer/login');
```

---

## 📝 Best Practices

### Component Creation

1. **Functional Components:** Use hooks (useState, useEffect)
2. **PropTypes:** Document props in JSDoc comments
3. **Default Props:** Provide sensible defaults
4. **Single Responsibility:** One component, one purpose

### State Management

- Use `useState` for local state
- Store auth data in `localStorage`
- Pass data via props or Context API (if needed)

### API Calls

- Always use try-catch
- Show loading states
- Handle errors gracefully
- Provide user feedback

### Styling

- Use Tailwind utilities first
- Create custom components for repeated patterns
- Keep responsive in mind
- Test on multiple screen sizes

---

## 🐛 Common Issues & Solutions

### Issue: QR Scanner not working
**Solution:** Ensure HTTPS or localhost, grant camera permissions

### Issue: API calls failing
**Solution:** Check VITE_API_URL in .env, verify backend is running

### Issue: Styles not applying
**Solution:** Restart dev server after Tailwind config changes

### Issue: Components not rendering
**Solution:** Check browser console for errors, verify imports

---

This documentation covers all major components. For specific implementation details, refer to the component source files which include inline comments.
