import React, { useState } from 'react';
import { Button, Card, Badge, Avatar, Input, Textarea } from './UI';

// Investment Detail Page
export const InvestmentDetailPage = ({ investmentId = '1' }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const investment = {
    id: 1,
    name: 'TechFlow AI',
    category: 'AI & Machine Learning',
    logo: '🤖',
    status: 'Active',
    description:
      'AI-powered workflow automation platform helping enterprises increase productivity by 40%.',
    founded: '2022',
    location: 'San Francisco, CA',
    team: 12,
    stage: 'Series A',
    amount: '$50,000',
    date: 'March 2024',
    return: '+15.2%',
    fundingRaised: '$500K',
    fundingTarget: '$2M',
    fundingProgress: 25,
  };

  const founders = [
    { id: 1, name: 'Alex Chen', role: 'CEO & Co-founder', avatar: '👨' },
    { id: 2, name: 'Sarah Johnson', role: 'CTO & Co-founder', avatar: '👩' },
    { id: 3, name: 'Michael Liu', role: 'Head of Product', avatar: '👨' },
  ];

  const updates = [
    {
      id: 1,
      date: 'Mar 15, 2024',
      title: 'Launch of v2.0',
      description: 'Major product update with improved UI and new features',
    },
    {
      id: 2,
      date: 'Mar 10, 2024',
      title: 'Partnerships Announced',
      description: 'New partnerships with Fortune 500 companies',
    },
    {
      id: 3,
      date: 'Mar 1, 2024',
      title: 'Series A Milestone',
      description: '$500K seed funding announcement',
    },
  ];

  const metrics = [
    { label: 'Monthly Revenue', value: '$45K', change: '+12% MoM' },
    { label: 'Active Users', value: '2.3K', change: '+25% YoY' },
    { label: 'Customer Retention', value: '92%', change: '+3% improvement' },
    { label: 'Market Valuation', value: '$2M', change: 'Pre-Series A' },
  ];

  return (
    <div className="section-container py-8">
      {/* Header */}
      <Card variant="border" className="mb-8 p-8">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="text-6xl flex-shrink-0">{investment.logo}</div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="heading-1">{investment.name}</h1>
              <Badge variant="success">{investment.status}</Badge>
            </div>
            <p className="text-gray-600 mb-4">{investment.category}</p>
            <p className="body-lg mb-6">{investment.description}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-600">Founded</p>
                <p className="font-semibold text-neutral-dark">
                  {investment.founded}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Location</p>
                <p className="font-semibold text-neutral-dark">
                  {investment.location}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Team Size</p>
                <p className="font-semibold text-neutral-dark">
                  {investment.team} members
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Stage</p>
                <p className="font-semibold text-neutral-dark">
                  {investment.stage}
                </p>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600 mb-1">My Investment</p>
            <p className="heading-3">{investment.amount}</p>
            <p className="text-2xl font-bold text-green-600 mb-4">
              {investment.return}
            </p>
            <Button variant="primary">Add More</Button>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <div className="mb-8 border-b border-gray-200 flex gap-8">
        {['Overview', 'Team', 'Updates', 'Documents'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab.toLowerCase())}
            className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-250 ${
              activeTab === tab.toLowerCase()
                ? 'border-primary-900 text-primary-900'
                : 'border-transparent text-gray-600 hover:text-neutral-dark'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Funding Progress */}
          <Card variant="border" className="p-6">
            <h3 className="heading-4 mb-4">Funding Progress</h3>
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-medium text-gray-600">
                {investment.fundingRaised} of {investment.fundingTarget}
              </span>
              <span className="text-sm font-semibold text-primary-900">
                {investment.fundingProgress}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-primary-900 h-3 rounded-full transition-all"
                style={{ width: `${investment.fundingProgress}%` }}
              />
            </div>
          </Card>

          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {metrics.map((metric, idx) => (
              <Card key={idx} variant="border" className="p-6">
                <p className="text-sm text-gray-600 mb-2">{metric.label}</p>
                <p className="heading-3 mb-2">{metric.value}</p>
                <Badge variant="success" className="text-xs">
                  {metric.change}
                </Badge>
              </Card>
            ))}
          </div>

          {/* Description */}
          <Card variant="border" className="p-6">
            <h3 className="heading-4 mb-4">About the Company</h3>
            <p className="body-lg mb-4">{investment.description}</p>
            <p className="text-gray-600">
              TechFlow AI is revolutionizing enterprise automation with cutting-edge
              AI technology. With offices in San Francisco and growing customer base
              in Asia, the company is positioned for rapid growth.
            </p>
          </Card>
        </div>
      )}

      {/* Team Tab */}
      {activeTab === 'team' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {founders.map((founder) => (
            <Card key={founder.id} variant="default" className="p-6">
              <div className="text-center">
                <div className="text-5xl mb-4">{founder.avatar}</div>
                <h4 className="heading-4 mb-1">{founder.name}</h4>
                <p className="text-gray-600 mb-6">{founder.role}</p>
                <Button variant="primary" size="sm" className="w-full justify-center">
                  View Profile
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Updates Tab */}
      {activeTab === 'updates' && (
        <div className="space-y-4">
          {updates.map((update) => (
            <Card key={update.id} variant="border" className="p-6">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="heading-4">{update.title}</h4>
                  <Badge variant="secondary">{update.date}</Badge>
                </div>
                <p className="text-gray-600">{update.description}</p>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Documents Tab */}
      {activeTab === 'documents' && (
        <Card variant="border" className="p-6">
          <p className="text-gray-600 text-center py-8">
            📄 Investment documents will be available after signing the agreement.
          </p>
        </Card>
      )}
    </div>
  );
};

// Login Page
export const LoginPage = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-light flex items-center justify-center p-4">
      <Card variant="border" className="w-full max-w-md">
        <div className="p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-900 to-primary-700 rounded-lg flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
              ℑ
            </div>
            <h1 className="heading-2">Welcome to Investora</h1>
            <p className="text-gray-600 mt-2">
              Sign in to access your investment portfolio
            </p>
          </div>

          {/* Form */}
          <div className="space-y-4 mb-6">
            <Input
              label="Email"
              type="email"
              placeholder="your@email.com"
              value={credentials.email}
              onChange={(e) =>
                setCredentials({ ...credentials, email: e.target.value })
              }
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={credentials.password}
              onChange={(e) =>
                setCredentials({ ...credentials, password: e.target.value })
              }
            />
            <div className="flex items-center">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded cursor-pointer"
              />
              <label className="ml-2 text-sm text-gray-600 cursor-pointer">
                Remember me
              </label>
            </div>
          </div>

          {/* Submit */}
          <Button variant="primary" className="w-full justify-center mb-4">
            Sign In
          </Button>

          {/* Links */}
          <div className="space-y-2 text-center">
            <a href="/forgot-password" className="text-primary-900 hover:text-primary-950 text-sm font-medium">
              Forgot password?
            </a>
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <a href="/register" className="text-primary-900 hover:text-primary-950 font-medium">
                Sign up
              </a>
            </p>
          </div>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-sm text-gray-500">OR</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Social Login */}
          <div className="space-y-2">
            <Button variant="secondary" className="w-full justify-center gap-2">
              <span>Continue with Google</span>
            </Button>
            <Button variant="secondary" className="w-full justify-center gap-2">
              <span>Continue with LinkedIn</span>
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

// Register Page
export const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'investor',
    agreeTerms: false,
  });

  return (
    <div className="min-h-screen bg-neutral-light flex items-center justify-center p-4">
      <Card variant="border" className="w-full max-w-md">
        <div className="p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-900 to-primary-700 rounded-lg flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
              ℑ
            </div>
            <h1 className="heading-2">Join Investora</h1>
            <p className="text-gray-600 mt-2">
              Create your account to start investing
            </p>
          </div>

          {/* Form */}
          <div className="space-y-4 mb-6">
            <Input
              label="Full Name"
              placeholder="Your name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <Input
              label="Email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              value={formData.confirmPassword}
              onChange={(e) =>
                setFormData({ ...formData, confirmPassword: e.target.value })
              }
            />
            <div>
              <label className="label mb-2 block">Account Type</label>
              <select
                value={formData.userType}
                onChange={(e) =>
                  setFormData({ ...formData, userType: e.target.value })
                }
                className="input-base"
              >
                <option value="investor">Investor</option>
                <option value="founder">Startup Founder</option>
              </select>
            </div>
            <div className="flex items-start">
              <input
                type="checkbox"
                checked={formData.agreeTerms}
                onChange={(e) =>
                  setFormData({ ...formData, agreeTerms: e.target.checked })
                }
                className="w-4 h-4 rounded cursor-pointer mt-1"
              />
              <label className="ml-2 text-sm text-gray-600 cursor-pointer">
                I agree to the{' '}
                <a href="/terms" className="text-primary-900 hover:text-primary-950">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="/privacy" className="text-primary-900 hover:text-primary-950">
                  Privacy Policy
                </a>
              </label>
            </div>
          </div>

          {/* Submit */}
          <Button variant="primary" className="w-full justify-center mb-4">
            Create Account
          </Button>

          {/* Links */}
          <p className="text-sm text-gray-600 text-center">
            Already have an account?{' '}
            <a href="/login" className="text-primary-900 hover:text-primary-950 font-medium">
              Sign in
            </a>
          </p>
        </div>
      </Card>
    </div>
  );
};

export default InvestmentDetailPage;
