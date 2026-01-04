import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Calendar, FileText, CheckCircle } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Alert from '../../components/Alert';
import { createProduct } from '../../services/api';

const CreateProduct = () => {
  const navigate = useNavigate();
  const [user] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    model: '',
    batchNumber: '',
    serialNumber: '',
    manufacturingDate: '',
    qualityStatus: 'passed',
    description: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      /**
       * IMPORTANT: Frontend sends ONLY raw product data
       * Backend handles:
       * - Data hashing
       * - Digital signature generation
       * - Blockchain transaction
       * - QR code generation
       */
      const response = await createProduct(formData);
      
      // Response contains: productId, qrCode, productHash, signature
      setSuccess(true);
      
      // Redirect to QR code display after 1 second
      setTimeout(() => {
        navigate(`/manufacturer/qr-code/${response.productId}`);
      }, 1000);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate('/manufacturer/dashboard');
  };

  return (
    <DashboardLayout userRole="manufacturer" user={user}>
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Create New Product</h2>
          <p className="text-gray-600">
            Register a new product and generate its QR code for verification
          </p>
        </div>

        {/* Alert Messages */}
        {error && (
          <Alert type="error" message={error} className="mb-6" onClose={() => setError('')} />
        )}
        {success && (
          <Alert
            type="success"
            title="Product Created Successfully!"
            message="Redirecting to QR code display..."
            className="mb-6"
          />
        )}

        {/* Form Card */}
        <Card>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Product Information */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Package className="h-5 w-5 mr-2 text-teal-500" />
                Product Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Product Name"
                  name="name"
                  type="text"
                  placeholder="e.g., Premium Headphones"
                  value={formData.name}
                  onChange={handleChange}
                  icon={Package}
                  required
                />
                <Input
                  label="Model / SKU"
                  name="model"
                  type="text"
                  placeholder="e.g., HP-2000X"
                  value={formData.model}
                  onChange={handleChange}
                  icon={FileText}
                />
              </div>
            </div>

            {/* Batch & Serial Numbers */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-teal-500" />
                Identification
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Batch Number"
                  name="batchNumber"
                  type="text"
                  placeholder="e.g., BATCH-2025-001"
                  value={formData.batchNumber}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Serial Number"
                  name="serialNumber"
                  type="text"
                  placeholder="e.g., SN-123456789"
                  value={formData.serialNumber}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Manufacturing Details */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Calendar className="h-5 w-5 mr-2 text-teal-500" />
                Manufacturing Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Manufacturing Date"
                  name="manufacturingDate"
                  type="date"
                  value={formData.manufacturingDate}
                  onChange={handleChange}
                  icon={Calendar}
                  required
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Quality Check Status
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  <select
                    name="qualityStatus"
                    value={formData.qualityStatus}
                    onChange={handleChange}
                    className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors"
                    required
                  >
                    <option value="passed">Passed</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description (Optional)
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                placeholder="Add any additional details about the product..."
                className="block w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-colors"
              />
            </div>

            {/* Important Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-start">
                <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-3 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-blue-900 mb-1">
                    Secure Registration
                  </h4>
                  <p className="text-sm text-blue-800">
                    Your product data will be securely hashed and signed by our backend system. 
                    A unique QR code will be generated containing the product hash and signature 
                    for blockchain verification.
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
                {loading ? 'Creating Product...' : 'Register Product'}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={handleCancel}
                disabled={loading}
              >
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default CreateProduct;
