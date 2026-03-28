import React, { useState } from 'react';
import { Button, Card, Badge, Input } from './UI';

// Startups Listing Page
export const StartupsPage = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const startups = [
    {
      id: 1,
      name: 'TechFlow AI',
      category: 'AI & ML',
      description: 'AI-powered workflow automation platform',
      fundingRequired: '$500K',
      fundingRaised: '$150K',
      progress: 30,
      verified: true,
      logo: '🤖',
      team: 5,
    },
    {
      id: 2,
      name: 'HealthSync',
      category: 'HealthTech',
      description: 'Connected health monitoring for hospitals',
      fundingRequired: '$1M',
      fundingRaised: '$450K',
      progress: 45,
      verified: true,
      logo: '⚕️',
      team: 8,
    },
    {
      id: 3,
      name: 'EcoChain',
      category: 'GreenTech',
      description: 'Blockchain for sustainable supply chain',
      fundingRequired: '$750K',
      fundingRaised: '$200K',
      progress: 27,
      verified: false,
      logo: '🌱',
      team: 4,
    },
    {
      id: 4,
      name: 'DataVault',
      category: 'Cybersecurity',
      description: 'Enterprise data security platform',
      fundingRequired: '$2M',
      fundingRaised: '$1.2M',
      progress: 60,
      verified: true,
      logo: '🔐',
      team: 12,
    },
    {
      id: 5,
      name: 'FintecHub',
      category: 'FinTech',
      description: 'Open banking API for SMBs',
      fundingRequired: '$1.5M',
      fundingRaised: '$800K',
      progress: 53,
      verified: true,
      logo: '💳',
      team: 7,
    },
    {
      id: 6,
      name: 'EdLearn',
      category: 'EdTech',
      description: 'Personalized learning platform',
      fundingRequired: '$600K',
      fundingRaised: '0',
      progress: 0,
      verified: false,
      logo: '📚',
      team: 3,
    },
  ];

  const categories = [
    'all',
    'AI & ML',
    'HealthTech',
    'GreenTech',
    'Cybersecurity',
    'FinTech',
    'EdTech',
  ];

  const filtered = startups.filter((startup) => {
    const matchesSearch = startup.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || startup.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="section-container py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="heading-2 mb-2">Discover Startups 🚀</h1>
        <p className="text-gray-600">
          Browse promising startups and investment opportunities.
        </p>
      </div>

      {/* Filters Section */}
      <Card variant="border" className="mb-8 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <Input
            type="search"
            placeholder="Search startups..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="input-base"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`flex-1 py-2.5 rounded-lg font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-primary-900 text-white'
                  : 'bg-gray-100 text-neutral-dark hover:bg-gray-200'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`flex-1 py-2.5 rounded-lg font-medium transition-colors ${
                viewMode === 'list'
                  ? 'bg-primary-900 text-white'
                  : 'bg-gray-100 text-neutral-dark hover:bg-gray-200'
              }`}
            >
              List
            </button>
          </div>
        </div>
        <p className="text-sm text-gray-600">
          Showing {filtered.length} startup{filtered.length !== 1 ? 's' : ''}
        </p>
      </Card>

      {/* Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((startup) => (
            <Card key={startup.id} variant="elevated" className="overflow-hidden cursor-pointer group">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{startup.logo}</div>
                  {startup.verified && (
                    <Badge variant="success">✓ Verified</Badge>
                  )}
                </div>

                {/* Title & Category */}
                <h3 className="heading-4 mb-1">{startup.name}</h3>
                <Badge variant="secondary" className="mb-3">
                  {startup.category}
                </Badge>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {startup.description}
                </p>

                {/* Funding Progress */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold text-gray-600">
                      Funding Progress
                    </span>
                    <span className="text-xs font-semibold text-primary-900">
                      {startup.progress}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-900 h-2 rounded-full transition-all"
                      style={{ width: `${startup.progress}%` }}
                    />
                  </div>
                </div>

                {/* Funding Info */}
                <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-200">
                  <div>
                    <p className="text-xs text-gray-500">Required</p>
                    <p className="font-semibold text-neutral-dark">
                      {startup.fundingRequired}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Raised</p>
                    <p className="font-semibold text-primary-900">
                      {startup.fundingRaised}
                    </p>
                  </div>
                </div>

                {/* Team */}
                <p className="text-xs text-gray-600 mb-4">
                  👥 {startup.team} team members
                </p>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="primary" size="sm" className="flex-1">
                    Invest
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1">
                    Details
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          {filtered.map((startup) => (
            <Card
              key={startup.id}
              variant="border"
              clickable
              className="p-6 group"
            >
              <div className="flex items-center gap-6">
                {/* Logo */}
                <div className="text-4xl flex-shrink-0">{startup.logo}</div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="heading-4">{startup.name}</h3>
                    {startup.verified && (
                      <Badge variant="success">✓ Verified</Badge>
                    )}
                  </div>
                  <p className="text-gray-600 text-sm mb-3">
                    {startup.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Badge variant="secondary">{startup.category}</Badge>
                    <div className="text-sm">
                      <span className="text-gray-600">Required: </span>
                      <span className="font-semibold text-neutral-dark">
                        {startup.fundingRequired}
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="text-gray-600">Raised: </span>
                      <span className="font-semibold text-primary-900">
                        {startup.fundingRaised}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Progress */}
                <div className="text-right flex-shrink-0">
                  <p className="text-2xl font-bold text-primary-900 mb-2">
                    {startup.progress}%
                  </p>
                  <Button variant="primary" size="sm">
                    Invest Now
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default StartupsPage;
