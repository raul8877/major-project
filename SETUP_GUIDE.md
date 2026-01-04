# 🚀 Quick Start Guide

## Prerequisites

- Node.js 18+ and npm
- Modern web browser with camera support (for QR scanning)
- Backend API server (see API Configuration below)

## Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd /Users/saimundragodar/Desktop/raul
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and update the API URL:
   ```
   VITE_API_URL=http://your-backend-url:5000/api
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
raul/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Alert.jsx
│   │   ├── Badge.jsx
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── DashboardLayout.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   ├── QRCodeGenerator.jsx
│   │   ├── QRScanner.jsx
│   │   └── Spinner.jsx
│   │
│   ├── pages/               # Page components
│   │   ├── Landing.jsx      # Landing page
│   │   ├── manufacturer/    # Manufacturer portal
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── CreateProduct.jsx
│   │   │   └── QRCodeDisplay.jsx
│   │   ├── distributor/     # Distributor portal
│   │   │   ├── Login.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── TransferOwnership.jsx
│   │   │   └── ProductHistory.jsx
│   │   └── customer/        # Customer verification
│   │       ├── ScanQR.jsx
│   │       └── VerificationResult.jsx
│   │
│   ├── services/            # API service layer
│   │   └── api.js
│   │
│   ├── utils/               # Helper functions
│   │   └── helpers.js
│   │
│   ├── App.jsx              # Main app with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
│
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── README.md                # This file
```

## 🎨 Design System

### Colors
- **Primary (Teal):** `#2DD4BF` - Main brand color
- **Blue:** `#3B82F6` - Distributor theme
- **Purple:** `#A855F7` - Customer theme
- **Green:** `#10B981` - Success states
- **Red:** `#EF4444` - Error states
- **Yellow:** `#F59E0B` - Warning states

### Typography
- **Font Family:** Inter (Google Fonts)
- **Heading:** Bold (700-800)
- **Body:** Regular (400-500)

## 🔐 User Roles & Features

### 1. Manufacturer Portal (`/manufacturer/*`)
**Login:** `/manufacturer/login`

**Features:**
- ✅ Register new products
- ✅ Generate QR codes with blockchain data
- ✅ View product dashboard
- ✅ Track product analytics
- ✅ Download/print QR codes

**Key Pages:**
- Dashboard: View all registered products
- Create Product: Add new product with details
- QR Code Display: View and download generated QR codes

### 2. Distributor Portal (`/distributor/*`)
**Login:** `/distributor/login`

**Features:**
- ✅ Scan product QR codes
- ✅ Transfer product ownership
- ✅ View product history
- ✅ Track inventory
- ✅ View transfer analytics

**Key Pages:**
- Dashboard: View products and transfers
- Transfer Ownership: Scan QR or manual entry
- Product History: View ownership timeline

### 3. Customer Portal (`/verify`)
**No login required**

**Features:**
- ✅ Scan product QR codes
- ✅ Verify product authenticity
- ✅ View product details
- ✅ See ownership history
- ✅ Check manufacturer info

**Key Pages:**
- Scan QR: Camera-based QR scanning
- Verification Result: Genuine/fake status

## 🔌 API Integration

### Configuration
Update `src/services/api.js` with your backend URL:

```javascript
const BASE_URL = process.env.VITE_API_URL || 'http://localhost:5000/api';
```

### Available Endpoints

#### Manufacturer APIs
```javascript
// Login
POST /api/manufacturer/login
Body: { email, password }

// Create product
POST /api/product/create
Body: { name, batchNumber, serialNumber, manufacturingDate, qualityStatus }

// Get products
GET /api/manufacturer/products

// Get product details
GET /api/product/:productId

// Get analytics
GET /api/manufacturer/analytics
```

#### Distributor APIs
```javascript
// Login
POST /api/distributor/login
Body: { email, password }

// Transfer ownership
POST /api/product/transfer
Body: { productId, fromAddress, toAddress }

// Get product history
GET /api/product/history/:productId

// Get products
GET /api/distributor/products

// Get analytics
GET /api/distributor/analytics
```

#### Customer APIs
```javascript
// Verify product (simple)
GET /api/product/verify?productId=xxx

// Verify product with QR data
POST /api/product/verify-qr
Body: { productId, productHash, manufacturerSignature }
```

### Authentication
The app uses JWT token authentication:
- Tokens are stored in `localStorage`
- Automatically included in API requests via interceptor
- Auto-logout on 401 responses

## 🔒 Security Architecture

### Frontend Responsibilities
- ✅ User interface and UX
- ✅ Form validation
- ✅ QR code scanning and generation
- ✅ API communication
- ✅ Token management

### Backend Responsibilities (Not Included)
- ✅ Data hashing (SHA-256)
- ✅ Digital signatures
- ✅ Blockchain transactions
- ✅ Ownership verification
- ✅ Smart contract interaction

**IMPORTANT:** Frontend NEVER performs cryptographic operations. All sensitive operations are handled by the backend.

## 🛠️ Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

### Adding New Features

1. **New Component:**
   - Create in `src/components/`
   - Export and import in pages

2. **New Page:**
   - Create in appropriate folder (`src/pages/manufacturer/`, etc.)
   - Add route in `src/App.jsx`

3. **New API Endpoint:**
   - Add function in `src/services/api.js`
   - Use in components with try-catch

## 📱 Mobile Responsiveness

The app is fully responsive and works on:
- ✅ Desktop (1920x1080+)
- ✅ Laptop (1366x768+)
- ✅ Tablet (768x1024)
- ✅ Mobile (375x667+)

All features including QR scanning work on mobile devices.

## 🎯 Testing

### Test User Flows

**Manufacturer:**
1. Login at `/manufacturer/login`
2. Create product with batch/serial
3. View generated QR code
4. Download/print QR

**Distributor:**
1. Login at `/distributor/login`
2. Scan product QR code
3. Transfer to new address
4. View product history

**Customer:**
1. Visit `/verify`
2. Scan product QR
3. View verification result
4. Check ownership history

## 🚨 Troubleshooting

### QR Scanner Not Working
- Ensure HTTPS or localhost (camera requires secure context)
- Grant camera permissions in browser
- Check if camera is not used by another app

### API Errors
- Verify backend is running
- Check `VITE_API_URL` in `.env`
- Inspect Network tab for error details
- Check CORS configuration on backend

### Build Errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf node_modules/.vite`
- Update dependencies: `npm update`

## 🌐 Deployment

### Build for Production
```bash
npm run build
```

Output will be in `dist/` folder.

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Environment Variables
Set these in your deployment platform:
- `VITE_API_URL` - Your backend API URL

## 📄 License

MIT License - Feel free to use for commercial or personal projects.

## 🤝 Contributing

This is a production-ready template. Feel free to:
- Add more features
- Improve UI/UX
- Optimize performance
- Add tests

## 📞 Support

For issues or questions:
1. Check this README
2. Review code comments
3. Check browser console for errors
4. Verify backend API is working

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
