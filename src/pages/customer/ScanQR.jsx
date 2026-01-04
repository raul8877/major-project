import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Package, QrCode, Search } from 'lucide-react';
import Button from '../../components/Button';
import Input from '../../components/Input';
import QRScanner from '../../components/QRScanner';
import Alert from '../../components/Alert';

const ScanQR = () => {
  const navigate = useNavigate();
  const [showScanner, setShowScanner] = useState(false);
  const [manualEntry, setManualEntry] = useState(false);
  const [productId, setProductId] = useState('');
  const [error, setError] = useState('');

  const handleScanSuccess = (data) => {
    // Navigate to verification result with scanned data
    navigate('/verify/result', {
      state: {
        qrData: data,
        scanned: true,
      },
    });
  };

  const handleScanError = (err) => {
    setError('Failed to scan QR code. Please try again.');
    setShowScanner(false);
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!productId.trim()) {
      setError('Please enter a valid product ID');
      return;
    }
    
    // Navigate to verification result with manual entry
    navigate('/verify/result', {
      state: {
        qrData: { productId },
        scanned: false,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
              <Package className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">VerifyChain</span>
          </Link>
          <Link to="/">
            <Button variant="outline" size="md">
              Back to Home
            </Button>
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                <QrCode className="h-10 w-10 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Verify Product Authenticity
            </h1>
            <p className="text-lg text-gray-600">
              Scan the QR code on your product to verify if it's genuine
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <Alert
              type="error"
              message={error}
              className="mb-6"
              onClose={() => setError('')}
            />
          )}

          {/* QR Scanner or Manual Entry */}
          {!showScanner && !manualEntry ? (
            <div className="space-y-6">
              {/* Scan QR Option */}
              <div
                onClick={() => setShowScanner(true)}
                className="bg-white rounded-xl shadow-card p-8 hover:shadow-card-hover transition-all cursor-pointer transform hover:-translate-y-1"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-purple-50 rounded-lg flex items-center justify-center">
                    <QrCode className="h-8 w-8 text-purple-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">
                      Scan QR Code
                    </h3>
                    <p className="text-gray-600">
                      Use your camera to scan the product's QR code
                    </p>
                  </div>
                  <div>
                    <Button variant="primary">Scan</Button>
                  </div>
                </div>
              </div>

              {/* OR Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-purple-50 text-gray-500 font-medium">OR</span>
                </div>
              </div>

              {/* Manual Entry Option */}
              <div
                onClick={() => setManualEntry(true)}
                className="bg-white rounded-xl shadow-card p-8 hover:shadow-card-hover transition-all cursor-pointer transform hover:-translate-y-1"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Search className="h-8 w-8 text-blue-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">
                      Enter Product ID
                    </h3>
                    <p className="text-gray-600">
                      Manually enter the product ID for verification
                    </p>
                  </div>
                  <div>
                    <Button variant="outline">Enter ID</Button>
                  </div>
                </div>
              </div>
            </div>
          ) : showScanner ? (
            <div className="bg-white rounded-xl shadow-card p-8">
              <QRScanner
                onScan={handleScanSuccess}
                onError={handleScanError}
              />
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-card p-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                Enter Product ID
              </h3>
              <form onSubmit={handleManualSubmit} className="space-y-6">
                <Input
                  label="Product ID"
                  type="text"
                  placeholder="Enter product ID (e.g., 0x123...)"
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                  icon={Search}
                  required
                />
                <div className="flex space-x-4">
                  <Button type="submit" variant="primary" size="lg" className="flex-1">
                    <Search className="h-5 w-5 mr-2" />
                    Verify Product
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    onClick={() => setManualEntry(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          )}

          {/* Info Section */}
          <div className="mt-12 bg-white rounded-xl shadow-card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Why Verify?
            </h3>
            <ul className="space-y-3">
              <InfoItem text="Ensure product authenticity and avoid counterfeits" />
              <InfoItem text="View complete product history and ownership" />
              <InfoItem text="Verify manufacturer and current owner information" />
              <InfoItem text="Check if product has been reported as stolen or fake" />
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-20">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400">
            © 2025 VerifyChain. Blockchain-Based Anti-Counterfeit System.
          </p>
        </div>
      </footer>
    </div>
  );
};

const InfoItem = ({ text }) => (
  <li className="flex items-start">
    <svg
      className="h-6 w-6 text-green-500 flex-shrink-0 mr-3"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
    <span className="text-gray-700">{text}</span>
  </li>
);

export default ScanQR;
