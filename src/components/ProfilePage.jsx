import React, { useState } from 'react';
import { Button, Card, Badge, Avatar, Input, Textarea, Tabs } from './UI';

// Profile Page
export const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Suman Singh',
    title: 'Angel Investor & Entrepreneur',
    location: 'San Francisco, CA',
    bio: 'Passionate about investing in early-stage tech startups with strong founders and innovative solutions.',
    email: 'suman@example.com',
    phone: '+1 (510) 555-0123',
    website: 'www.sumansingh.com',
    rating: 4.8,
    reviews: 24,
    verified: true,
    joinedDate: 'January 2021',
  });

  const [formData, setFormData] = useState(profile);

  const handleSaveProfile = () => {
    setProfile(formData);
    setIsEditing(false);
  };

  const investments = [
    {
      id: 1,
      name: 'TechFlow AI',
      amount: '50K',
      date: 'Mar 2024',
      status: 'Active',
      return: '+15.2%',
    },
    {
      id: 2,
      name: 'HealthSync',
      amount: '100K',
      date: 'Feb 2024',
      status: 'Active',
      return: '+8.5%',
    },
    {
      id: 3,
      name: 'DataVault',
      amount: '150K',
      date: 'Jan 2024',
      status: 'Active',
      return: '+22.3%',
    },
  ];

  const reviews = [
    {
      id: 1,
      reviewer: 'Alex Chen',
      company: 'TechFlow AI',
      rating: 5,
      text: 'Excellent investor! Very supportive and provides great mentorship.',
      date: 'Mar 2024',
    },
    {
      id: 2,
      reviewer: 'Emma Johnson',
      company: 'HealthSync',
      rating: 5,
      text: 'Amazing experience working with Suman. Great insights on scaling strategies.',
      date: 'Feb 2024',
    },
    {
      id: 3,
      reviewer: 'David Kumar',
      company: 'DataVault',
      rating: 4,
      text: 'Very responsive and helpful. Would definitely work together again.',
      date: 'Jan 2024',
    },
  ];

  const tabs = [
    {
      label: 'About',
      content: (
        <div className="space-y-6">
          {isEditing ? (
            <div className="space-y-4">
              <Input
                label="Full Name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
              <Input
                label="Title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
              <Input
                label="Location"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
              />
              <Textarea
                label="Bio"
                value={formData.bio}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
              />
              <Input
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
              <Input
                label="Phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
              <Input
                label="Website"
                value={formData.website}
                onChange={(e) =>
                  setFormData({ ...formData, website: e.target.value })
                }
              />
              <div className="flex gap-3">
                <Button
                  variant="primary"
                  onClick={handleSaveProfile}
                >
                  Save Changes
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setFormData(profile);
                    setIsEditing(false);
                  }}
                >
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div>
                <p className="text-sm text-gray-600 mb-1">Full Name</p>
                <p className="heading-4">{profile.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Title</p>
                <p className="body-base">{profile.title}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Location</p>
                <p className="body-base">{profile.location}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Bio</p>
                <p className="body-base">{profile.bio}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Email</p>
                  <p className="body-base">{profile.email}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Phone</p>
                  <p className="body-base">{profile.phone}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Website</p>
                <a href={profile.website} className="text-primary-900 hover:text-primary-950 font-medium">
                  {profile.website}
                </a>
              </div>
              <Button
                variant="primary"
                onClick={() => setIsEditing(true)}
              >
                Edit Profile
              </Button>
            </>
          )}
        </div>
      ),
    },
    {
      label: 'Investments',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card variant="border">
              <div className="p-6 text-center">
                <p className="text-gray-600 text-sm mb-2">Total Invested</p>
                <p className="heading-3 text-primary-900">$300K</p>
              </div>
            </Card>
            <Card variant="border">
              <div className="p-6 text-center">
                <p className="text-gray-600 text-sm mb-2">Active Portfolios</p>
                <p className="heading-3">{investments.length}</p>
              </div>
            </Card>
            <Card variant="border">
              <div className="p-6 text-center">
                <p className="text-gray-600 text-sm mb-2">Avg Return</p>
                <p className="heading-3 text-green-600">+15.3%</p>
              </div>
            </Card>
          </div>
          {investments.map((investment) => (
            <Card key={investment.id} variant="border" className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="heading-4 mb-1">{investment.name}</h4>
                  <p className="text-sm text-gray-600">
                    Invested {investment.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className="heading-4 mb-1">${investment.amount}</p>
                  <p className="text-sm text-green-600 font-medium">
                    {investment.return}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ),
    },
    {
      label: 'Reviews',
      content: (
        <div className="space-y-4">
          <div className="flex items-center gap-4 mb-6">
            <div>
              <p className="heading-3 text-primary-900">{profile.rating}</p>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={i < Math.floor(profile.rating) ? '⭐' : '☆'}
                  >
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="heading-4">{profile.reviews} Reviews</p>
              <p className="text-sm text-gray-600">Based on investor feedback</p>
            </div>
          </div>
          {reviews.map((review) => (
            <Card key={review.id} variant="border" className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <Avatar name={review.reviewer} size="md" />
                <div className="flex-1">
                  <h4 className="heading-4">{review.reviewer}</h4>
                  <p className="text-sm text-gray-600 mb-2">
                    {review.company}
                  </p>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={i < review.rating ? '⭐' : '☆'}
                      >
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-500">{review.date}</p>
              </div>
              <p className="text-gray-700">{review.text}</p>
            </Card>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className="section-container py-8">
      {/* Profile Header */}
      <Card variant="border" className="mb-8 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-primary-900 to-primary-700" />
        <div className="px-6 pb-6">
          <div className="flex flex-col md:flex-row items-start md:items-end gap-6 -mt-16 mb-6">
            <Avatar name={profile.name} size="xl" />
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="heading-2">{profile.name}</h1>
                {profile.verified && (
                  <Badge variant="success">✓ Verified</Badge>
                )}
              </div>
              <p className="text-gray-600 mb-2">{profile.title}</p>
              <p className="text-sm text-gray-500">
                📍 {profile.location} • Member since {profile.joinedDate}
              </p>
            </div>
            <div className="text-right">
              <div className="mb-4">
                <p className="heading-3 text-primary-900">{profile.rating}</p>
                <div className="flex gap-1 justify-end">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={i < Math.floor(profile.rating) ? '⭐' : '☆'}
                    >
                    </span>
                  ))}
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  {profile.reviews} reviews
                </p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <Tabs tabs={tabs} defaultTab={0} />
        </div>
      </Card>
    </div>
  );
};

export default ProfilePage;
