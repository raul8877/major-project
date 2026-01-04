import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import {
  Package,
  CheckCircle,
  XCircle,
  AlertTriangle,
  User,
  Calendar,
  MapPin,
  ExternalLink,
  ArrowLeft,
  Shield,
} from 'lucide-react';
import Button from '../../components/Button';
import Card from '../../components/Card';
import Spinner from '../../components/Spinner';
import Badge from '../../components/Badge';
import Alert from '../../components/Alert';
import { verifyProduct, verifyProductWithQR } from '../../services/api';
import { formatDateTime, shortenAddress } from '../../utils/helpers';

const VerificationResult = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const { qrData, scanned } = location.state || {};
    
    if (!qrData) {
      navigate('/verify');
      return;
    }

    verifyProductData(qrData, scanned);
  }, []);

  const verifyProductData = async (qrData, isScanned) => {
    setLoading(true);
    setError('');

    try {
      let verificationResult;
      
      if (isScanned && qrData.productHash && qrData.manufacturerSignature) {
        // Full QR scan with hash and signature
        verificationResult = await verifyProductWithQR(qrData);
      } else {
        // Simple product ID verification
        verificationResult = await verifyProduct(qrData.productId);
      }
      
      setResult(verificationResult);
    } catch (err) {
      setError('Verification failed. Product may not exist or network error occurred.');
      // Use mock data for demo
      setResult(getMockResult(qrData.productId));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <Spinner size="xl" message="Verifying product on blockchain..." />
        </div>
      </div>
    );
  }

  const isGenuine = result?.isGenuine;
  const status = result?.status || 'unknown';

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
          <Link to="/verify">
            <Button variant="outline" size="md">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Scan Another
            </Button>
          </Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Error Alert */}
          {error && (
            <Alert type="warning" message={error} className="mb-6" />
          )}

          {/* Verification Status */}
          <StatusCard isGenuine={isGenuine} status={status} />

          {/* Product Details */}
          {result?.product && (
            <Card className="mb-6">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-teal-50 rounded-lg flex items-center justify-center">
                    <Package className="h-8 w-8 text-teal-500" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {result.product.name}
                    </h2>
                    <p className="text-gray-600 font-mono text-sm">
                      ID: {shortenAddress(result.product.id, 8)}
                    </p>
                  </div>
                </div>
                <Badge status={result.product.status} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <DetailItem
                  icon={<Package className="h-5 w-5 text-gray-500" />}
                  label="Batch Number"
                  value={result.product.batchNumber}
                />
                <DetailItem
                  icon={<Package className="h-5 w-5 text-gray-500" />}
                  label="Serial Number"
                  value={result.product.serialNumber}
                />
                <DetailItem
                  icon={<Calendar className="h-5 w-5 text-gray-500" />}
                  label="Manufacturing Date"
                  value={result.product.manufacturingDate}
                />
                <DetailItem
                  icon={<Shield className="h-5 w-5 text-gray-500" />}
                  label="Quality Status"
                  value={result.product.qualityStatus || 'Passed'}
                />
              </div>

              {result.product.description && (
                <div className="mt-6 pt-6 border-t">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Description</h3>
                  <p className="text-gray-900">{result.product.description}</p>
                </div>
              )}
            </Card>
          )}

          {/* Manufacturer Info */}
          {result?.manufacturer && (
            <Card className="mb-6 bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Manufacturer Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <DetailItem
                  icon={<User className="h-5 w-5 text-teal-600" />}
                  label="Name"
                  value={result.manufacturer.name}
                />
                <DetailItem
                  icon={<MapPin className="h-5 w-5 text-teal-600" />}
                  label="Location"
                  value={result.manufacturer.location || 'N/A'}
                />
                <DetailItem
                  icon={<Shield className="h-5 w-5 text-teal-600" />}
                  label="Wallet Address"
                  value={shortenAddress(result.manufacturer.address)}
                  mono
                />
                <DetailItem
                  icon={<CheckCircle className="h-5 w-5 text-teal-600" />}
                  label="Verified"
                  value={result.manufacturer.verified ? 'Yes' : 'No'}
                />
              </div>
            </Card>
          )}

          {/* Current Owner */}
          {result?.owner && (
            <Card className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Current Owner
              </h3>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center">
                  <User className="h-6 w-6 text-purple-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Owner Address</p>
                  <p className="font-mono text-gray-900 font-medium">
                    {shortenAddress(result.owner)}
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Ownership History */}
          {result?.history && result.history.length > 0 && (
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                Ownership History
              </h3>
              <div className="space-y-4">
                {result.history.map((item, index) => (
                  <HistoryItem key={index} item={item} isFirst={index === 0} />
                ))}
              </div>
            </Card>
          )}

          {/* Blockchain Verification */}
          {result?.transactionHash && (
            <Card className="mt-6 bg-blue-50 border border-blue-200">
              <div className="flex items-start">
                <ExternalLink className="h-6 w-6 text-blue-500 flex-shrink-0" />
                <div className="ml-4">
                  <h4 className="text-lg font-semibold text-blue-900 mb-2">
                    Blockchain Verification
                  </h4>
                  <p className="text-sm text-blue-800 mb-3">
                    This product is registered on the blockchain. View transaction:
                  </p>
                  <a
                    href={`https://etherscan.io/tx/${result.transactionHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 font-mono text-sm font-medium"
                  >
                    {shortenAddress(result.transactionHash, 12)}
                    <ExternalLink className="h-4 w-4 ml-2" />
                  </a>
                </div>
              </div>
            </Card>
          )}

          {/* Actions */}
          <div className="mt-8 flex justify-center space-x-4">
            <Link to="/verify">
              <Button variant="primary" size="lg">
                Verify Another Product
              </Button>
            </Link>
            <Link to="/">
              <Button variant="outline" size="lg">
                Back to Home
              </Button>
            </Link>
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

const StatusCard = ({ isGenuine, status }) => {
  const configs = {
    genuine: {
      icon: CheckCircle,
      title: 'Genuine Product ✓',
      message: 'This product has been verified as authentic on the blockchain.',
      bgColor: 'from-green-50 to-emerald-50',
      borderColor: 'border-green-200',
      iconColor: 'text-green-500',
      textColor: 'text-green-900',
    },
    fake: {
      icon: XCircle,
      title: 'Counterfeit Alert!',
      message: 'This product could not be verified. It may be counterfeit or fake.',
      bgColor: 'from-red-50 to-rose-50',
      borderColor: 'border-red-200',
      iconColor: 'text-red-500',
      textColor: 'text-red-900',
    },
    suspicious: {
      icon: AlertTriangle,
      title: 'Suspicious Product',
      message: 'Verification returned suspicious results. Exercise caution.',
      bgColor: 'from-yellow-50 to-orange-50',
      borderColor: 'border-yellow-200',
      iconColor: 'text-yellow-600',
      textColor: 'text-yellow-900',
    },
  };

  const config = isGenuine ? configs.genuine : (status === 'suspicious' ? configs.suspicious : configs.fake);
  const Icon = config.icon;

  return (
    <Card className={`mb-6 bg-gradient-to-r ${config.bgColor} border-2 ${config.borderColor}`}>
      <div className="flex items-start space-x-4">
        <div className={`w-16 h-16 bg-white rounded-full flex items-center justify-center flex-shrink-0`}>
          <Icon className={`h-10 w-10 ${config.iconColor}`} />
        </div>
        <div className="flex-1">
          <h2 className={`text-2xl font-bold mb-2 ${config.textColor}`}>
            {config.title}
          </h2>
          <p className={`text-lg ${config.textColor}`}>
            {config.message}
          </p>
        </div>
      </div>
    </Card>
  );
};

const DetailItem = ({ icon, label, value, mono = false }) => (
  <div className="flex items-start space-x-3">
    <div className="mt-1">{icon}</div>
    <div className="flex-1">
      <p className="text-sm text-gray-600 mb-1">{label}</p>
      <p className={`text-gray-900 font-medium ${mono ? 'font-mono text-sm' : ''}`}>
        {value}
      </p>
    </div>
  </div>
);

const HistoryItem = ({ item, isFirst }) => (
  <div className={`flex items-start space-x-4 pb-4 ${!isFirst && 'border-t pt-4'}`}>
    <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center flex-shrink-0">
      <User className="h-5 w-5 text-teal-500" />
    </div>
    <div className="flex-1">
      <div className="flex items-start justify-between mb-1">
        <h4 className="font-semibold text-gray-900 capitalize">{item.event}</h4>
        <span className="text-sm text-gray-500">{formatDateTime(item.timestamp)}</span>
      </div>
      <div className="text-sm text-gray-600 space-y-1">
        {item.from && (
          <p>
            From: <span className="font-mono">{shortenAddress(item.from)}</span>
          </p>
        )}
        {item.to && (
          <p>
            To: <span className="font-mono">{shortenAddress(item.to)}</span>
          </p>
        )}
      </div>
    </div>
  </div>
);

// Mock data for demo
const getMockResult = (productId) => ({
  isGenuine: Math.random() > 0.3, // 70% genuine for demo
  status: 'genuine',
  product: {
    id: productId,
    name: 'Premium Headphones',
    batchNumber: 'BATCH-2025-001',
    serialNumber: 'SN-123456789',
    manufacturingDate: '2025-01-15',
    qualityStatus: 'passed',
    status: 'Active',
    description: 'High-quality wireless headphones with noise cancellation',
  },
  manufacturer: {
    name: 'TechAudio Inc.',
    address: '0xManufacturer1234567890',
    location: 'San Francisco, CA',
    verified: true,
  },
  owner: '0xCurrentOwner123456',
  history: [
    {
      event: 'manufactured',
      timestamp: '2025-01-15T10:30:00Z',
      to: '0xManufacturer1234567890',
    },
    {
      event: 'transferred',
      timestamp: '2025-01-20T14:20:00Z',
      from: '0xManufacturer1234567890',
      to: '0xDistributor456',
    },
    {
      event: 'transferred',
      timestamp: '2025-01-22T09:15:00Z',
      from: '0xDistributor456',
      to: '0xCurrentOwner123456',
    },
  ],
  transactionHash: '0x' + 'a'.repeat(64),
});

export default VerificationResult;
