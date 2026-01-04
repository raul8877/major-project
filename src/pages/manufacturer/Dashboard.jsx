import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Plus, Package, TrendingUp, ShoppingBag, AlertTriangle, Settings as SettingsIcon, User, Bell, Lock } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import Spinner from '../../components/Spinner';
import Input from '../../components/Input';
import { getManufacturerProducts, getManufacturerAnalytics } from '../../services/api';
import { formatDate, shortenAddress } from '../../utils/helpers';

const ManufacturerDashboard = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'home';
  const [products, setProducts] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get user from localStorage
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    // Fetch products and analytics
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      // In a real app, these would be actual API calls
      // For now, using mock data
      const [productsData, analyticsData] = await Promise.all([
        getManufacturerProducts().catch(() => getMockProducts()),
        getManufacturerAnalytics().catch(() => getMockAnalytics()),
      ]);
      
      setProducts(productsData);
      setAnalytics(analyticsData);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = () => {
    navigate('/manufacturer/create-product');
  };

  const handleViewQR = (productId) => {
    navigate(`/manufacturer/qr-code/${productId}`);
  };

  if (loading) {
    return (
      <DashboardLayout userRole="manufacturer" user={user}>
        <div className="flex items-center justify-center h-96">
          <Spinner size="lg" message="Loading dashboard..." />
        </div>
      </DashboardLayout>
    );
  }

  // Render content based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'products':
        return renderProductsTab();
      case 'analytics':
        return renderAnalyticsTab();
      case 'settings':
        return renderSettingsTab();
      default:
        return renderHomeTab();
    }
  };

  const renderHomeTab = () => (
    <>
      {/* Header with CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.companyName || user?.name || 'Manufacturer'}!
          </h2>
          <p className="text-gray-600">Manage your products and view analytics</p>
        </div>
        <Button
          variant="primary"
          size="lg"
          onClick={handleCreateProduct}
          className="mt-4 sm:mt-0"
        >
          <Plus className="h-5 w-5 mr-2" />
          Create New Product
        </Button>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          icon={<Package className="h-8 w-8 text-teal-500" />}
          title="Total Products"
          value={analytics?.totalProducts || 0}
          bgColor="bg-teal-50"
        />
        <StatsCard
          icon={<ShoppingBag className="h-8 w-8 text-blue-500" />}
          title="Monthly Sales"
          value={analytics?.monthlySales || 0}
          bgColor="bg-blue-50"
        />
        <StatsCard
          icon={<TrendingUp className="h-8 w-8 text-green-500" />}
          title="Verified Products"
          value={analytics?.verifiedProducts || 0}
          bgColor="bg-green-50"
        />
        <StatsCard
          icon={<AlertTriangle className="h-8 w-8 text-orange-500" />}
          title="Defect Rate"
          value={`${analytics?.defectRate || 0}%`}
          bgColor="bg-orange-50"
        />
      </div>

      {/* Products List */}
      <Card className="overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold text-gray-900">Recent Products</h3>
          <Button variant="outline" size="sm" onClick={handleCreateProduct}>
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No products yet</h3>
            <p className="text-gray-600 mb-6">
              Get started by creating your first product
            </p>
            <Button variant="primary" onClick={handleCreateProduct}>
              <Plus className="h-5 w-5 mr-2" />
              Create Product
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Product ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Batch Number</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Manufacturing Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.slice(0, 5).map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <span className="font-mono text-sm text-gray-600">
                        {shortenAddress(product.id, 6)}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-medium text-gray-900">{product.name}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-gray-600">{product.batchNumber}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-gray-600">{formatDate(product.manufacturingDate)}</span>
                    </td>
                    <td className="py-4 px-4">
                      <Badge status={product.status} />
                    </td>
                    <td className="py-4 px-4">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewQR(product.id)}
                      >
                        View QR
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );

  const renderProductsTab = () => (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">All Products</h2>
        <p className="text-gray-600 mt-1">View and manage all your registered products</p>
      </div>
      <Card>
        <div className="flex justify-between items-center mb-4">
          <Input placeholder="Search products..." className="max-w-md" />
          <Button variant="primary" onClick={handleCreateProduct}>
            <Plus className="h-4 w-4 mr-2" />
            Create Product
          </Button>
        </div>
        <div className="text-center py-12 text-gray-500">
          Products list view - Full table coming soon
        </div>
      </Card>
    </>
  );

  const renderAnalyticsTab = () => (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Analytics</h2>
        <p className="text-gray-600 mt-1">View detailed performance metrics</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatsCard
          icon={<Package className="h-8 w-8 text-teal-500" />}
          title="Total Products"
          value={analytics?.totalProducts || 0}
          bgColor="bg-teal-50"
        />
        <StatsCard
          icon={<ShoppingBag className="h-8 w-8 text-blue-500" />}
          title="Monthly Sales"
          value={analytics?.monthlySales || 0}
          bgColor="bg-blue-50"
        />
        <StatsCard
          icon={<TrendingUp className="h-8 w-8 text-green-500" />}
          title="Verified Products"
          value={analytics?.verifiedProducts || 0}
          bgColor="bg-green-50"
        />
        <StatsCard
          icon={<AlertTriangle className="h-8 w-8 text-orange-500" />}
          title="Defect Rate"
          value={`${analytics?.defectRate || 0}%`}
          bgColor="bg-orange-50"
        />
      </div>
      <Card>
        <div className="text-center py-12 text-gray-500">
          Detailed charts and analytics coming soon
        </div>
      </Card>
    </>
  );

  const renderSettingsTab = () => (
    <>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
        <p className="text-gray-600 mt-1">Manage your account and preferences</p>
      </div>
      <div className="grid gap-6">
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <User className="h-5 w-5 text-teal-600" />
            <h3 className="text-lg font-semibold">Profile Information</h3>
          </div>
          <div className="space-y-4">
            <Input label="Company Name" value={user?.companyName || ''} readOnly />
            <Input label="Email" value={user?.email || ''} readOnly />
            <Button variant="primary">Update Profile</Button>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <Lock className="h-5 w-5 text-teal-600" />
            <h3 className="text-lg font-semibold">Security</h3>
          </div>
          <div className="space-y-4">
            <Input label="Current Password" type="password" />
            <Input label="New Password" type="password" />
            <Button variant="primary">Change Password</Button>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3 mb-4">
            <Bell className="h-5 w-5 text-teal-600" />
            <h3 className="text-lg font-semibold">Notifications</h3>
          </div>
          <div className="space-y-3">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded" defaultChecked />
              <span>Email notifications for new verifications</span>
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded" defaultChecked />
              <span>Product transfer alerts</span>
            </label>
            <Button variant="primary">Save Preferences</Button>
          </div>
        </Card>
      </div>
    </>
  );

  return (
    <DashboardLayout userRole="manufacturer" user={user}>
      {renderContent()}
    </DashboardLayout>
  );
};

const StatsCard = ({ icon, title, value, bgColor }) => (
  <Card className="flex items-center space-x-4">
    <div className={`w-16 h-16 ${bgColor} rounded-lg flex items-center justify-center`}>
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-600 mb-1">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </Card>
);

// Mock data functions (remove these when backend is ready)
const getMockProducts = () => [
  {
    id: '0x1a2b3c4d5e6f7g8h9i0j',
    name: 'Premium Headphones',
    batchNumber: 'BATCH-2025-001',
    manufacturingDate: '2025-01-15',
    status: 'Active',
  },
  {
    id: '0x2b3c4d5e6f7g8h9i0j1k',
    name: 'Wireless Mouse',
    batchNumber: 'BATCH-2025-002',
    manufacturingDate: '2025-01-20',
    status: 'Active',
  },
];

const getMockAnalytics = () => ({
  totalProducts: 25,
  monthlySales: 1250,
  verifiedProducts: 980,
  defectRate: 2.5,
});

export default ManufacturerDashboard;
