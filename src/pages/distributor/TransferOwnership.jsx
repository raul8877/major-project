import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QrCode, ArrowRight, User, CheckCircle } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Alert from '../../components/Alert';
import QRScanner from '../../components/QRScanner';
import Modal from '../../components/Modal';
import { transferOwnership, getProductDetails } from '../../services/api';
import { shortenAddress } from '../../utils/helpers';

const TransferOwnership = () => {
  const navigate = useNavigate();
  const [user] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
  const [showScanner, setShowScanner] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [product, setProduct] = useState(null);
  
  const [formData, setFormData] = useState({
    productId: '',
    fromAddress: user?.walletAddress || '0xManufacturerAddress',
    toAddress: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleScanSuccess = async (data) => {
    setShowScanner(false);
    
    // Extract productId from scanned data
    const productId = data.productId;
    setFormData({
      ...formData,
      productId,
    });

    // Fetch product details to auto-fill form
    try {
      const productData = await getProductDetails(productId).catch(() => ({
        id: productId,
        name: 'Product Name',
        currentOwner: '0xCurrentOwner123',
      }));
      setProduct(productData);
      setFormData({
        ...formData,
        productId,
        fromAddress: productData.currentOwner || formData.fromAddress,
      });
    } catch (err) {
      console.error('Failed to fetch product:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      /**
       * IMPORTANT: Frontend sends ONLY transfer data
       * Backend handles:
       * - Ownership verification
       * - Blockchain transaction
       * - Updating ownership records
       * - Digital signature
       */
      const response = await transferOwnership({
        productId: formData.productId,
        fromAddress: formData.fromAddress,
        toAddress: formData.toAddress,
      });
      
      setSuccess(true);
      
      // Redirect to product history after 2 seconds
      setTimeout(() => {
        navigate(`/distributor/history/${formData.productId}`);
      }, 2000);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to transfer ownership. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout userRole="distributor" user={user}>
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Transfer Ownership</h2>
          <p className="text-gray-600">
            Scan product QR code or enter product ID to transfer ownership
          </p>
        </div>

        {/* Alert Messages */}
        {error && (
          <Alert type="error" message={error} className="mb-6" onClose={() => setError('')} />
        )}
        {success && (
          <Alert
            type="success"
            title="Ownership Transferred Successfully!"
            message="Redirecting to product history..."
            className="mb-6"
          />
        )}

        {/* Scan QR Button */}
        <Card className="mb-6">
          <div className="text-center">
            <div className="mb-4 flex justify-center">
              <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center">
                <QrCode className="h-10 w-10 text-teal-500" />
              </div>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Scan Product QR Code
            </h3>
            <p className="text-gray-600 mb-6">
              Use your camera to scan the product's QR code for quick transfer
            </p>
            <Button
              variant="primary"
              size="lg"
              onClick={() => setShowScanner(true)}
            >
              <QrCode className="h-5 w-5 mr-2" />
              Start Scanning
            </Button>
          </div>
        </Card>

        {/* OR Divider */}
        <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-gray-50 text-gray-500 font-medium">OR</span>
          </div>
        </div>

        {/* Manual Entry Form */}
        <Card>
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            Manual Transfer Entry
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Product ID */}
            <Input
              label="Product ID"
              name="productId"
              type="text"
              placeholder="Enter product ID or scan QR code"
              value={formData.productId}
              onChange={handleChange}
              required
            />

            {/* Product Details (if loaded) */}
            {product && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-blue-900 mb-2">
                      Product Found
                    </h4>
                    <div className="space-y-1 text-sm text-blue-800">
                      <p><strong>Name:</strong> {product.name}</p>
                      <p><strong>Current Owner:</strong> {shortenAddress(product.currentOwner)}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* From Address */}
            <Input
              label="From Address (Current Owner)"
              name="fromAddress"
              type="text"
              placeholder="0x..."
              value={formData.fromAddress}
              onChange={handleChange}
              icon={User}
              required
            />

            {/* To Address */}
            <Input
              label="To Address (New Owner)"
              name="toAddress"
              type="text"
              placeholder="0x..."
              value={formData.toAddress}
              onChange={handleChange}
              icon={User}
              required
            />

            {/* Important Notice */}
            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
              <div className="flex items-start">
                <ArrowRight className="h-5 w-5 text-orange-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-orange-900 mb-1">
                    Transfer Verification
                  </h4>
                  <p className="text-sm text-orange-800">
                    Ownership transfer will be verified and recorded on the blockchain. 
                    This action cannot be undone. Make sure the addresses are correct.
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-4 pt-4">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                className="flex-1"
              >
                <ArrowRight className="h-5 w-5 mr-2" />
                {loading ? 'Transferring...' : 'Transfer Ownership'}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={() => navigate('/distributor/dashboard')}
                disabled={loading}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>

      {/* QR Scanner Modal */}
      <Modal
        isOpen={showScanner}
        onClose={() => setShowScanner(false)}
        title="Scan Product QR Code"
        size="lg"
      >
        <QRScanner
          onScan={handleScanSuccess}
          onError={(err) => {
            setError('Failed to scan QR code. Please try again.');
            setShowScanner(false);
          }}
        />
      </Modal>
    </DashboardLayout>
  );
};

export default TransferOwnership;
