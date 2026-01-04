import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, User, Calendar, ArrowRight, ExternalLink } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Spinner from '../../components/Spinner';
import Badge from '../../components/Badge';
import Alert from '../../components/Alert';
import { getProductHistory, getProductDetails } from '../../services/api';
import { formatDateTime, shortenAddress } from '../../utils/helpers';

const ProductHistory = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [user] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
  const [product, setProduct] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProductHistory();
  }, [productId]);

  const fetchProductHistory = async () => {
    setLoading(true);
    try {
      // Fetch both product details and history
      const [productData, historyData] = await Promise.all([
        getProductDetails(productId).catch(() => getMockProduct()),
        getProductHistory(productId).catch(() => getMockHistory()),
      ]);
      
      setProduct(productData);
      setHistory(historyData);
    } catch (err) {
      setError('Failed to load product history.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout userRole="distributor" user={user}>
        <div className="flex items-center justify-center h-96">
          <Spinner size="lg" message="Loading product history..." />
        </div>
      </DashboardLayout>
    );
  }

  if (error && !product) {
    return (
      <DashboardLayout userRole="distributor" user={user}>
        <Alert type="error" message={error} />
        <Button onClick={() => navigate('/distributor/dashboard')} className="mt-4">
          Back to Dashboard
        </Button>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout userRole="distributor" user={user}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => navigate('/distributor/dashboard')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <Button
            variant="primary"
            onClick={() => navigate('/distributor/transfer')}
          >
            <ArrowRight className="h-5 w-5 mr-2" />
            Transfer Ownership
          </Button>
        </div>

        {/* Product Details Card */}
        <Card className="mb-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-teal-50 rounded-lg flex items-center justify-center">
                  <Package className="h-6 w-6 text-teal-500" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
                  <p className="text-gray-600 font-mono text-sm">
                    ID: {shortenAddress(product.id, 8)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <InfoItem label="Batch Number" value={product.batchNumber} />
                <InfoItem label="Serial Number" value={product.serialNumber} />
                <InfoItem label="Manufacturing Date" value={product.manufacturingDate} />
                <div>
                  <p className="text-sm text-gray-600 mb-1">Status</p>
                  <Badge status={product.status} />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Current Owner */}
        <Card className="mb-6 bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Current Owner</p>
                <p className="text-lg font-semibold text-gray-900 font-mono">
                  {shortenAddress(product.currentOwner)}
                </p>
              </div>
            </div>
            <Badge status="Active" />
          </div>
        </Card>

        {/* Ownership History Timeline */}
        <Card>
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            Ownership History
          </h3>

          {history.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Calendar className="h-12 w-12 mx-auto mb-3 text-gray-300" />
              <p>No transfer history available</p>
            </div>
          ) : (
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>

              {/* Timeline items */}
              <div className="space-y-6">
                {history.map((item, index) => (
                  <TimelineItem
                    key={index}
                    item={item}
                    isFirst={index === 0}
                    isLast={index === history.length - 1}
                  />
                ))}
              </div>
            </div>
          )}
        </Card>

        {/* Blockchain Verification */}
        {product.transactionHash && (
          <Card className="mt-6 bg-blue-50 border border-blue-200">
            <div className="flex items-start">
              <div className="flex-shrink-0">
                <ExternalLink className="h-6 w-6 text-blue-500" />
              </div>
              <div className="ml-4">
                <h4 className="text-lg font-semibold text-blue-900 mb-2">
                  Blockchain Verification
                </h4>
                <p className="text-sm text-blue-800 mb-3">
                  This product's ownership is secured on the blockchain. View transaction details:
                </p>
                <a
                  href={`https://etherscan.io/tx/${product.transactionHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-mono text-sm font-medium"
                >
                  {shortenAddress(product.transactionHash, 12)}
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </div>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

const InfoItem = ({ label, value }) => (
  <div>
    <p className="text-sm text-gray-600 mb-1">{label}</p>
    <p className="text-gray-900 font-medium">{value}</p>
  </div>
);

const TimelineItem = ({ item, isFirst, isLast }) => {
  const getEventIcon = () => {
    switch (item.event) {
      case 'manufactured':
        return <Package className="h-5 w-5 text-white" />;
      case 'transferred':
        return <ArrowRight className="h-5 w-5 text-white" />;
      default:
        return <User className="h-5 w-5 text-white" />;
    }
  };

  const getEventColor = () => {
    switch (item.event) {
      case 'manufactured':
        return 'bg-green-500';
      case 'transferred':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="relative flex items-start pl-14">
      {/* Timeline dot */}
      <div
        className={`absolute left-3 w-6 h-6 rounded-full ${getEventColor()} flex items-center justify-center z-10`}
      >
        {getEventIcon()}
      </div>

      {/* Content */}
      <div className="flex-1 bg-gray-50 rounded-lg p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h4 className="font-semibold text-gray-900 capitalize">
              {item.event}
            </h4>
            <p className="text-sm text-gray-600">{formatDateTime(item.timestamp)}</p>
          </div>
          {item.transactionHash && (
            <a
              href={`https://etherscan.io/tx/${item.transactionHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-600 hover:text-teal-700"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="space-y-2 text-sm">
          {item.from && (
            <div className="flex items-center">
              <span className="text-gray-600 w-16">From:</span>
              <span className="font-mono text-gray-900">{shortenAddress(item.from)}</span>
            </div>
          )}
          {item.to && (
            <div className="flex items-center">
              <span className="text-gray-600 w-16">To:</span>
              <span className="font-mono text-gray-900">{shortenAddress(item.to)}</span>
            </div>
          )}
          {item.details && (
            <p className="text-gray-700">{item.details}</p>
          )}
        </div>
      </div>
    </div>
  );
};

// Mock data for demo
const getMockProduct = () => ({
  id: '0x1a2b3c4d5e6f7g8h9i0j',
  name: 'Premium Headphones',
  batchNumber: 'BATCH-2025-001',
  serialNumber: 'SN-123456789',
  manufacturingDate: '2025-01-15',
  status: 'Active',
  currentOwner: '0xCurrentOwner12345',
  transactionHash: '0xtxhash1234567890',
});

const getMockHistory = () => [
  {
    event: 'manufactured',
    timestamp: '2025-01-15T10:30:00Z',
    to: '0xManufacturer123',
    details: 'Product manufactured and registered on blockchain',
    transactionHash: '0xtx1',
  },
  {
    event: 'transferred',
    timestamp: '2025-01-20T14:20:00Z',
    from: '0xManufacturer123',
    to: '0xDistributor456',
    details: 'Transferred to distributor',
    transactionHash: '0xtx2',
  },
  {
    event: 'transferred',
    timestamp: '2025-01-22T09:15:00Z',
    from: '0xDistributor456',
    to: '0xRetailer789',
    details: 'Transferred to retailer',
    transactionHash: '0xtx3',
  },
];

export default ProductHistory;
