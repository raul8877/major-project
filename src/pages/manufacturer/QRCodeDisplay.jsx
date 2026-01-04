import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Download, Copy, Check, ArrowLeft, ExternalLink } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Spinner from '../../components/Spinner';
import QRCodeGenerator from '../../components/QRCodeGenerator';
import Alert from '../../components/Alert';
import { getProductDetails } from '../../services/api';
import { copyToClipboard, formatDate, downloadFile } from '../../utils/helpers';

const QRCodeDisplay = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [user] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState({
    productId: false,
    hash: false,
    signature: false,
  });

  useEffect(() => {
    fetchProductDetails();
  }, [productId]);

  const fetchProductDetails = async () => {
    setLoading(true);
    try {
      // Backend returns: product details, productHash, manufacturerSignature, qrCode
      const data = await getProductDetails(productId);
      setProduct(data);
    } catch (err) {
      setError('Failed to load product details.');
      // Use mock data for demo
      setProduct(getMockProduct());
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (field, value) => {
    const success = await copyToClipboard(value);
    if (success) {
      setCopied({ ...copied, [field]: true });
      setTimeout(() => setCopied({ ...copied, [field]: false }), 2000);
    }
  };

  const handleDownloadData = () => {
    const data = {
      productId: product.id,
      productHash: product.hash,
      manufacturerSignature: product.signature,
    };
    downloadFile(JSON.stringify(data, null, 2), `product-${product.id}-data.json`, 'application/json');
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <DashboardLayout userRole="manufacturer" user={user}>
        <div className="flex items-center justify-center h-96">
          <Spinner size="lg" message="Loading product details..." />
        </div>
      </DashboardLayout>
    );
  }

  if (error && !product) {
    return (
      <DashboardLayout userRole="manufacturer" user={user}>
        <Alert type="error" message={error} />
        <Button onClick={() => navigate('/manufacturer/dashboard')} className="mt-4">
          Back to Dashboard
        </Button>
      </DashboardLayout>
    );
  }

  // Data to encode in QR code
  const qrData = {
    productId: product.id,
    productHash: product.hash,
    manufacturerSignature: product.signature,
  };

  return (
    <DashboardLayout userRole="manufacturer" user={user}>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={() => navigate('/manufacturer/dashboard')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="flex space-x-3">
            <Button variant="outline" onClick={handleDownloadData}>
              <Download className="h-4 w-4 mr-2" />
              Download Data
            </Button>
            <Button variant="primary" onClick={handlePrint}>
              <Download className="h-4 w-4 mr-2" />
              Print QR Code
            </Button>
          </div>
        </div>

        {/* Success Alert */}
        <Alert
          type="success"
          title="Product Successfully Registered!"
          message="QR code has been generated. You can now print and attach it to your product."
          className="mb-6"
        />

        {/* QR Code Section */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* QR Code */}
          <Card className="text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Product QR Code</h3>
            <QRCodeGenerator data={qrData} size={300} />
            <p className="mt-4 text-sm text-gray-600">
              This QR code contains the product ID, hash, and manufacturer signature
            </p>
          </Card>

          {/* Product Details */}
          <Card>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Product Details</h3>
            <div className="space-y-4">
              <DetailRow label="Product Name" value={product.name} />
              <DetailRow label="Batch Number" value={product.batchNumber} />
              <DetailRow label="Serial Number" value={product.serialNumber} />
              <DetailRow label="Manufacturing Date" value={formatDate(product.manufacturingDate)} />
              <DetailRow label="Quality Status" value={product.qualityStatus} badge />
              {product.description && (
                <DetailRow label="Description" value={product.description} />
              )}
            </div>
          </Card>
        </div>

        {/* Blockchain Data */}
        <Card>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Blockchain Data</h3>
          <div className="space-y-4">
            {/* Product ID */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product ID
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={product.id}
                  readOnly
                  className="flex-1 px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg font-mono text-sm text-gray-900"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy('productId', product.id)}
                >
                  {copied.productId ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Product Hash */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Hash (SHA-256)
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={product.hash}
                  readOnly
                  className="flex-1 px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg font-mono text-sm text-gray-900"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy('hash', product.hash)}
                >
                  {copied.hash ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Manufacturer Signature */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Manufacturer Signature
              </label>
              <div className="flex items-center space-x-2">
                <textarea
                  value={product.signature}
                  readOnly
                  rows={3}
                  className="flex-1 px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg font-mono text-sm text-gray-900"
                />
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleCopy('signature', product.signature)}
                >
                  {copied.signature ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Blockchain Transaction (if available) */}
            {product.transactionHash && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Blockchain Transaction
                </label>
                <a
                  href={`https://etherscan.io/tx/${product.transactionHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-teal-600 hover:text-teal-700 font-mono text-sm"
                >
                  {product.transactionHash}
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </div>
            )}
          </div>
        </Card>

        {/* Instructions */}
        <Card className="mt-6 bg-blue-50 border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">Next Steps</h3>
          <ol className="list-decimal list-inside space-y-2 text-blue-800">
            <li>Download or print the QR code</li>
            <li>Attach the QR code to your product packaging</li>
            <li>Customers can scan to verify authenticity</li>
            <li>Track product ownership through the supply chain</li>
          </ol>
        </Card>
      </div>
    </DashboardLayout>
  );
};

const DetailRow = ({ label, value, badge = false }) => (
  <div className="flex justify-between items-start">
    <span className="text-sm font-medium text-gray-700">{label}:</span>
    {badge ? (
      <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
        {value}
      </span>
    ) : (
      <span className="text-sm text-gray-900 text-right max-w-xs">{value}</span>
    )}
  </div>
);

// Mock data for demo
const getMockProduct = () => ({
  id: '0x' + Math.random().toString(16).substr(2, 20),
  name: 'Premium Headphones',
  batchNumber: 'BATCH-2025-001',
  serialNumber: 'SN-123456789',
  manufacturingDate: '2025-01-15',
  qualityStatus: 'passed',
  description: 'High-quality wireless headphones with noise cancellation',
  hash: '0x' + 'a'.repeat(64),
  signature: '0x' + 'b'.repeat(130),
  transactionHash: '0x' + 'c'.repeat(64),
});

export default QRCodeDisplay;
