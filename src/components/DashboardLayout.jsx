import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Home, Package, BarChart3, Settings, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';

/**
 * Dashboard Layout Component with Sidebar
 * @param {Object} props
 * @param {ReactNode} props.children - Page content
 * @param {string} props.userRole - 'manufacturer' | 'distributor'
 * @param {Object} props.user - User data
 */
const DashboardLayout = ({ children, userRole, user }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    navigate(`/${userRole}/login`);
  };

  const manufacturerNavItems = [
    { icon: Home, label: 'Home', path: '/manufacturer/dashboard', id: 'home' },
    { icon: Package, label: 'Products', path: '/manufacturer/dashboard?tab=products', id: 'products' },
    { icon: BarChart3, label: 'Analytics', path: '/manufacturer/dashboard?tab=analytics', id: 'analytics' },
    { icon: Settings, label: 'Settings', path: '/manufacturer/dashboard?tab=settings', id: 'settings' },
  ];

  const distributorNavItems = [
    { icon: Home, label: 'Home', path: '/distributor/dashboard', id: 'home' },
    { icon: Package, label: 'Products', path: '/distributor/dashboard?tab=products', id: 'products' },
    { icon: Settings, label: 'Settings', path: '/distributor/dashboard?tab=settings', id: 'settings' },
  ];

  const navItems = userRole === 'manufacturer' ? manufacturerNavItems : distributorNavItems;

  const isActivePath = (path, id) => {
    const searchParams = new URLSearchParams(location.search);
    const tab = searchParams.get('tab');
    
    // Home is active when no tab or tab=home
    if (id === 'home') {
      return location.pathname === path && (!tab || tab === 'home');
    }
    
    // Other tabs are active when their tab param matches
    return location.pathname === path && tab === id;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between p-6 border-b">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                <Package className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">VerifyChain</span>
            </div>
            <button
              className="lg:hidden text-gray-600"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActivePath(item.path, item.id);
              return (
                <Link
                  key={item.id}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    active
                      ? 'bg-teal-50 text-teal-600'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* User section */}
          <div className="p-4 border-t">
            <div className="mb-3 px-4 py-3 bg-gray-50 rounded-lg">
              <p className="text-sm font-medium text-gray-900">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-gray-500">{user?.email || ''}</p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full"
            >
              <LogOut className="h-5 w-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:ml-64">
        {/* Top bar */}
        <header className="bg-white shadow-sm border-b sticky top-0 z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              className="lg:hidden text-gray-600"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900">
              {userRole === 'manufacturer' ? 'Manufacturer' : 'Distributor'} Dashboard
            </h1>
            <div className="w-10"></div> {/* Spacer for mobile */}
          </div>
        </header>

        {/* Page content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
