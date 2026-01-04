import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Package, Wallet } from 'lucide-react';
import Input from '../../components/Input';
import Button from '../../components/Button';
import Alert from '../../components/Alert';
import { manufacturerLogin } from '../../services/api';

const ManufacturerLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [useWallet, setUseWallet] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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

    try {
      // DEMO MODE: Mock authentication (remove when backend is ready)
      // Accept any email/password for demo purposes
      if (formData.email && formData.password) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock response
        const mockResponse = {
          token: 'mock-jwt-token-' + Date.now(),
          user: {
            id: 'manufacturer-' + Date.now(),
            email: formData.email,
            role: 'manufacturer',
            companyName: 'Demo Manufacturing Co.'
          }
        };
        
        // Store auth token and user data
        localStorage.setItem('authToken', mockResponse.token);
        localStorage.setItem('user', JSON.stringify(mockResponse.user));
        
        // Navigate to dashboard
        navigate('/manufacturer/dashboard');
      } else {
        setError('Please enter email and password');
      }
      
      // REAL API CALL (uncomment when backend is ready):
      // const response = await manufacturerLogin(formData);
      // localStorage.setItem('authToken', response.token);
      // localStorage.setItem('user', JSON.stringify(response.user));
      // navigate('/manufacturer/dashboard');
      
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-teal-500 rounded-lg flex items-center justify-center">
              <Package className="h-7 w-7 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">VerifyChain</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Manufacturer Login</h1>
          <p className="text-gray-600">Access your manufacturer dashboard</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-xl shadow-card p-8">
          {error && (
            <Alert type="error" message={error} className="mb-6" />
          )}

          {/* Login Method Toggle */}
          <div className="flex space-x-2 mb-6 p-1 bg-gray-100 rounded-lg">
            <button
              onClick={() => setUseWallet(false)}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                !useWallet
                  ? 'bg-white text-teal-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Mail className="h-4 w-4 inline mr-2" />
              Email
            </button>
            <button
              onClick={() => setUseWallet(true)}
              className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
                useWallet
                  ? 'bg-white text-teal-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Wallet className="h-4 w-4 inline mr-2" />
              Wallet
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {useWallet ? (
              <Input
                label="Wallet Address"
                name="email"
                type="text"
                placeholder="0x..."
                value={formData.email}
                onChange={handleChange}
                icon={Wallet}
                required
              />
            ) : (
              <Input
                label="Email Address"
                name="email"
                type="email"
                placeholder="manufacturer@example.com"
                value={formData.email}
                onChange={handleChange}
                icon={Mail}
                required
              />
            )}

            <Input
              label="Password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              icon={Lock}
              required
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2 rounded border-gray-300 text-teal-500 focus:ring-teal-500" />
                <span className="text-gray-600">Remember me</span>
              </label>
              <a href="#" className="text-teal-600 hover:text-teal-700 font-medium">
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="w-full"
            >
              Sign In
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link to="/manufacturer/register" className="text-teal-600 hover:text-teal-700 font-medium">
              Register as Manufacturer
            </Link>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link to="/" className="text-gray-600 hover:text-gray-900 text-sm">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ManufacturerLogin;
