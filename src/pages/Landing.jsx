import { Link } from 'react-router-dom';
import { Package, Shield, Users, CheckCircle, QrCode, TrendingUp } from 'lucide-react';
import Button from '../components/Button';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <nav className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
              <Package className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">VerifyChain</span>
          </div>
          <div className="flex space-x-4">
            <Link to="/verify">
              <Button variant="outline" size="md">
                Verify Product
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Blockchain-Based
            <span className="text-teal-500"> Product Verification</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10">
            Fight counterfeits with cutting-edge blockchain technology. Verify authenticity,
            track ownership, and protect your brand.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/manufacturer/login">
              <Button variant="primary" size="lg">
                <Package className="h-5 w-5 mr-2" />
                Manufacturer Login
              </Button>
            </Link>
            <Link to="/distributor/login">
              <Button variant="outline" size="lg">
                <Users className="h-5 w-5 mr-2" />
                Distributor Login
              </Button>
            </Link>
            <Link to="/verify">
              <Button variant="secondary" size="lg">
                <QrCode className="h-5 w-5 mr-2" />
                Verify Product
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Package className="h-12 w-12 text-teal-500" />}
            title="Register Products"
            description="Manufacturers register products with unique identifiers and generate QR codes."
          />
          <FeatureCard
            icon={<Shield className="h-12 w-12 text-teal-500" />}
            title="Blockchain Security"
            description="All product data is secured on the blockchain with cryptographic signatures."
          />
          <FeatureCard
            icon={<CheckCircle className="h-12 w-12 text-teal-500" />}
            title="Instant Verification"
            description="Customers scan QR codes to instantly verify product authenticity."
          />
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Key Benefits
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <BenefitCard title="Anti-Counterfeit Protection" />
            <BenefitCard title="Supply Chain Transparency" />
            <BenefitCard title="Brand Trust & Reputation" />
            <BenefitCard title="Ownership Tracking" />
            <BenefitCard title="Real-Time Verification" />
            <BenefitCard title="Tamper-Proof Records" />
          </div>
        </div>
      </section>

      {/* User Roles */}
      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Three User Roles
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <RoleCard
            icon={<Package className="h-10 w-10 text-white" />}
            title="Manufacturer"
            description="Register products, generate QR codes, and manage your product catalog."
            bgColor="bg-teal-500"
            link="/manufacturer/login"
          />
          <RoleCard
            icon={<Users className="h-10 w-10 text-white" />}
            title="Distributor / Retailer"
            description="Transfer ownership, track products, and maintain supply chain integrity."
            bgColor="bg-blue-500"
            link="/distributor/login"
          />
          <RoleCard
            icon={<QrCode className="h-10 w-10 text-white" />}
            title="Customer"
            description="Scan QR codes to verify product authenticity and view ownership history."
            bgColor="bg-purple-500"
            link="/verify"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-400">
            © 2025 VerifyChain. Blockchain-Based Anti-Counterfeit System.
          </p>
        </div>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-white rounded-xl shadow-card p-8 text-center hover:shadow-card-hover transition-shadow">
    <div className="flex justify-center mb-4">{icon}</div>
    <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const BenefitCard = ({ title }) => (
  <div className="flex items-center space-x-3 p-4 bg-teal-50 rounded-lg">
    <CheckCircle className="h-6 w-6 text-teal-500 flex-shrink-0" />
    <span className="font-medium text-gray-900">{title}</span>
  </div>
);

const RoleCard = ({ icon, title, description, bgColor, link }) => (
  <Link to={link}>
    <div className="bg-white rounded-xl shadow-card p-6 hover:shadow-card-hover transition-all transform hover:-translate-y-1">
      <div className={`w-16 h-16 ${bgColor} rounded-lg flex items-center justify-center mb-4`}>
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  </Link>
);

export default Landing;
