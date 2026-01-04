import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary.jsx';

// Lazy load components for better error isolation
const Landing = React.lazy(() => import('./pages/Landing.jsx'));
const ManufacturerLogin = React.lazy(() => import('./pages/manufacturer/Login.jsx'));
const ManufacturerRegister = React.lazy(() => import('./pages/manufacturer/Register.jsx'));
const ManufacturerDashboard = React.lazy(() => import('./pages/manufacturer/Dashboard.jsx'));
const CreateProduct = React.lazy(() => import('./pages/manufacturer/CreateProduct.jsx'));
const QRCodeDisplay = React.lazy(() => import('./pages/manufacturer/QRCodeDisplay.jsx'));
const DistributorLogin = React.lazy(() => import('./pages/distributor/Login.jsx'));
const DistributorRegister = React.lazy(() => import('./pages/distributor/Register.jsx'));
const DistributorDashboard = React.lazy(() => import('./pages/distributor/Dashboard.jsx'));
const TransferOwnership = React.lazy(() => import('./pages/distributor/TransferOwnership.jsx'));
const ProductHistory = React.lazy(() => import('./pages/distributor/ProductHistory.jsx'));
const ScanQR = React.lazy(() => import('./pages/customer/ScanQR.jsx'));
const VerificationResult = React.lazy(() => import('./pages/customer/VerificationResult.jsx'));

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <React.Suspense fallback={
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: '100vh',
            backgroundColor: '#f9fafb'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '50px', 
                height: '50px', 
                border: '4px solid #2DD4BF', 
                borderTopColor: 'transparent',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 20px'
              }}></div>
              <p style={{ color: '#6b7280', fontSize: '16px' }}>Loading...</p>
            </div>
          </div>
        }>
        <Routes>
          {/* Landing Page */}
          <Route path="/" element={<Landing />} />

          {/* Manufacturer Routes */}
          <Route path="/manufacturer/login" element={<ManufacturerLogin />} />
          <Route path="/manufacturer/register" element={<ManufacturerRegister />} />
          <Route path="/manufacturer/dashboard" element={<ManufacturerDashboard />} />
          <Route path="/manufacturer/create-product" element={<CreateProduct />} />
          <Route path="/manufacturer/qr-code/:productId" element={<QRCodeDisplay />} />

          {/* Distributor Routes */}
          <Route path="/distributor/login" element={<DistributorLogin />} />
          <Route path="/distributor/register" element={<DistributorRegister />} />
          <Route path="/distributor/dashboard" element={<DistributorDashboard />} />
          <Route path="/distributor/transfer" element={<TransferOwnership />} />
          <Route path="/distributor/history/:productId" element={<ProductHistory />} />

          {/* Customer Routes */}
          <Route path="/verify" element={<ScanQR />} />
          <Route path="/verify/result" element={<VerificationResult />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </React.Suspense>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
