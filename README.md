# Blockchain-Based Anti-Counterfeit Product Verification System

A complete React.js frontend for product verification using blockchain technology.

## Features

- **Manufacturer Portal**: Register products, generate QR codes
- **Distributor Portal**: Transfer ownership, track product history
- **Customer Portal**: Scan and verify product authenticity

## Tech Stack

- React 18 with Vite
- React Router for navigation
- Tailwind CSS for styling
- Axios for API calls
- QR code generation and scanning
- Recharts for analytics

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/        # Reusable UI components
├── pages/            # Page components
│   ├── manufacturer/ # Manufacturer portal
│   ├── distributor/  # Distributor portal
│   └── customer/     # Customer verification
├── services/         # API service layer
├── utils/            # Helper functions
├── assets/           # Images and static files
└── App.jsx           # Main app component
```

## API Integration

All API endpoints are configured in `src/services/api.js`. Update the `BASE_URL` to point to your backend server.

### Key Endpoints

- `POST /api/manufacturer/login` - Manufacturer authentication
- `POST /api/product/create` - Register new product
- `POST /api/product/transfer` - Transfer ownership
- `GET /api/product/verify?productId=...` - Verify product authenticity

## User Roles

### 1. Manufacturer
- Login with credentials
- Create and register products
- Generate QR codes for products
- View product dashboard

### 2. Distributor/Retailer
- Login with credentials
- Scan QR codes
- Transfer product ownership
- View ownership history

### 3. Customer
- Scan product QR code
- Verify product authenticity
- View product history
- No login required

## Security Notes

- Frontend does NOT handle cryptographic operations
- All hashing, signing, and blockchain logic is backend-only
- Frontend sends only raw data to APIs
- Backend returns signed data and QR code information

## Design

The UI follows a modern, clean design with:
- Teal/turquoise primary color scheme
- Responsive layout (mobile + desktop)
- Clear success/error states
- Loading indicators
- Professional typography

## License

MIT
