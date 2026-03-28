import React, { useState } from 'react';
import {
  Button,
  Card,
  Badge,
  Input,
  Select,
  Textarea,
  Avatar,
  Spinner,
  Toast,
  Tabs,
  ProgressBar,
  Modal,
} from './UI';

// Component Showcase/Reference Page
export const ComponentShowcase = () => {
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState('success');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'technology',
    bio: '',
  });

  const tabs = [
    {
      label: 'Buttons',
      content: (
        <div className="space-y-4">
          <div className="section">
            <h4 className="heading-4 mb-4">Button Variants</h4>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
          </div>

          <div className="section">
            <h4 className="heading-4 mb-4">Button Sizes</h4>
            <div className="flex flex-wrap gap-4 items-center">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>

          <div className="section">
            <h4 className="heading-4 mb-4">Button States</h4>
            <div className="flex flex-wrap gap-4">
              <Button>Default</Button>
              <Button disabled>Disabled</Button>
              <Button variant="primary" size="lg">
                Wide Button
              </Button>
            </div>
          </div>
        </div>
      ),
    },
    {
      label: 'Cards',
      content: (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="default" className="p-6">
            <h4 className="heading-4 mb-2">Default Card</h4>
            <p className="text-gray-600 mb-4">
              Standard card with hover shadow effect.
            </p>
            <Button variant="primary" size="sm">
              Action
            </Button>
          </Card>

          <Card variant="elevated" className="p-6">
            <h4 className="heading-4 mb-2">Elevated Card</h4>
            <p className="text-gray-600 mb-4">
              Elevated card with scale transform on hover.
            </p>
            <Button variant="primary" size="sm">
              Action
            </Button>
          </Card>

          <Card variant="border" className="p-6">
            <h4 className="heading-4 mb-2">Border Card</h4>
            <p className="text-gray-600 mb-4">
              Card with visible border and hover effect.
            </p>
            <Button variant="primary" size="sm">
              Action
            </Button>
          </Card>
        </div>
      ),
    },
    {
      label: 'Badges',
      content: (
        <div className="space-y-4">
          <div className="section">
            <h4 className="heading-4 mb-4">Badge Variants</h4>
            <div className="flex flex-wrap gap-3">
              <Badge variant="primary">Primary Badge</Badge>
              <Badge variant="success">✓ Success</Badge>
              <Badge variant="warning">⚠ Warning</Badge>
              <Badge variant="error">✗ Error</Badge>
              <Badge variant="secondary">Secondary</Badge>
            </div>
          </div>

          <div className="section">
            <h4 className="heading-4 mb-4">Status Badges</h4>
            <div className="flex flex-wrap gap-3">
              <Badge variant="success">Approved</Badge>
              <Badge variant="warning">Pending</Badge>
              <Badge variant="error">Rejected</Badge>
              <Badge variant="secondary">Draft</Badge>
            </div>
          </div>
        </div>
      ),
    },
    {
      label: 'Forms',
      content: (
        <Card variant="border" className="p-6 max-w-md">
          <h4 className="heading-4 mb-6">Form Example</h4>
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
            <Select
              label="Category"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              options={[
                { label: 'Technology', value: 'technology' },
                { label: 'Healthcare', value: 'healthcare' },
                { label: 'Finance', value: 'finance' },
              ]}
            />
            <Textarea
              label="Bio"
              placeholder="Tell us about yourself"
              value={formData.bio}
              onChange={(e) =>
                setFormData({ ...formData, bio: e.target.value })
              }
              rows={4}
            />
          </div>
          <Button variant="primary" className="w-full justify-center">
            Submit
          </Button>
        </Card>
      ),
    },
    {
      label: 'Avatars',
      content: (
        <div className="space-y-6">
          <div className="section">
            <h4 className="heading-4 mb-4">Avatar Sizes</h4>
            <div className="flex items-center gap-6">
              <div className="text-center">
                <Avatar name="Small User" size="sm" />
                <p className="text-xs text-gray-600 mt-2">Small</p>
              </div>
              <div className="text-center">
                <Avatar name="Medium User" size="md" />
                <p className="text-xs text-gray-600 mt-2">Medium</p>
              </div>
              <div className="text-center">
                <Avatar name="Large User" size="lg" />
                <p className="text-xs text-gray-600 mt-2">Large</p>
              </div>
              <div className="text-center">
                <Avatar name="XLarge User" size="xl" />
                <p className="text-xs text-gray-600 mt-2">XLarge</p>
              </div>
            </div>
          </div>

          <div className="section">
            <h4 className="heading-4 mb-4">Avatar with Different Names</h4>
            <div className="flex gap-8">
              <div className="text-center">
                <Avatar name="Sarah Johnson" size="lg" />
                <p className="text-sm text-gray-600 mt-2">Sarah Johnson</p>
              </div>
              <div className="text-center">
                <Avatar name="Mike Chen" size="lg" />
                <p className="text-sm text-gray-600 mt-2">Mike Chen</p>
              </div>
              <div className="text-center">
                <Avatar name="Emma Davis" size="lg" />
                <p className="text-sm text-gray-600 mt-2">Emma Davis</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      label: 'Progress',
      content: (
        <div className="space-y-6">
          <div className="section">
            <h4 className="heading-4 mb-4">Progress Bars</h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Project A</span>
                  <span className="text-sm font-medium text-primary-900">
                    65%
                  </span>
                </div>
                <ProgressBar progress={65} variant="primary" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Project B</span>
                  <span className="text-sm font-medium text-green-600">
                    100%
                  </span>
                </div>
                <ProgressBar progress={100} variant="success" />
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Project C</span>
                  <span className="text-sm font-medium text-yellow-600">
                    45%
                  </span>
                </div>
                <ProgressBar progress={45} variant="warning" />
              </div>
            </div>
          </div>

          <div className="section">
            <h4 className="heading-4 mb-4">Loading Spinners</h4>
            <div className="flex gap-6 items-center justify-center">
              <Spinner size="sm" />
              <Spinner size="md" />
              <Spinner size="lg" />
            </div>
          </div>
        </div>
      ),
    },
    {
      label: 'Modals',
      content: (
        <div className="section">
          <h4 className="heading-4 mb-4">Modal & Dialogs</h4>
          <Button
            variant="primary"
            onClick={() => setShowModal(true)}
          >
            Open Modal
          </Button>

          <Modal
            isOpen={showModal}
            onClose={() => setShowModal(false)}
            title="Confirm Action"
            actions={[
              <Button
                key="cancel"
                variant="secondary"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </Button>,
              <Button
                key="confirm"
                variant="primary"
                onClick={() => {
                  setShowModal(false);
                  setShowToast(true);
                  setToastType('success');
                }}
              >
                Confirm
              </Button>,
            ]}
          >
            <p className="text-gray-700">
              Are you sure you want to proceed with this action?
            </p>
          </Modal>
        </div>
      ),
    },
    {
      label: 'Notifications',
      content: (
        <div className="space-y-4">
          <div className="section">
            <h4 className="heading-4 mb-4">Toast Notifications</h4>
            <div className="space-y-3">
              <Button
                variant="primary"
                onClick={() => {
                  setShowToast(true);
                  setToastType('success');
                }}
              >
                Success Toast
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  setShowToast(true);
                  setToastType('error');
                }}
              >
                Error Toast
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  setShowToast(true);
                  setToastType('warning');
                }}
              >
                Warning Toast
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  setShowToast(true);
                  setToastType('info');
                }}
              >
                Info Toast
              </Button>
            </div>
          </div>

          {showToast && (
            <Toast
              message="This is a sample toast notification!"
              type={toastType}
              onClose={() => setShowToast(false)}
            />
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="section-container py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="heading-1 mb-2">Component Showcase</h1>
        <p className="text-gray-600">
          Interactive reference guide for all Investora design system components.
        </p>
      </div>

      {/* Component Sections */}
      <Card variant="border" className="mb-8">
        <div className="p-8">
          <Tabs tabs={tabs} defaultTab={0} />
        </div>
      </Card>

      {/* Typography Reference */}
      <Card variant="border" className="mb-8 p-8">
        <h2 className="heading-2 mb-6">Typography System</h2>
        <div className="space-y-4">
          <div>
            <h1 className="heading-1">Heading 1 - 36px Bold</h1>
            <p className="text-xs text-gray-500">Use for page titles</p>
          </div>
          <div>
            <h2 className="heading-2">Heading 2 - 30px Bold</h2>
            <p className="text-xs text-gray-500">Use for section headers</p>
          </div>
          <div>
            <h3 className="heading-3">Heading 3 - 24px Semibold</h3>
            <p className="text-xs text-gray-500">Use for card headers</p>
          </div>
          <div>
            <h4 className="heading-4">Heading 4 - 20px Semibold</h4>
            <p className="text-xs text-gray-500">Use for subsections</p>
          </div>
          <div>
            <p className="body-lg">Body Large - 18px Regular</p>
            <p className="text-xs text-gray-500">Use for prominent text</p>
          </div>
          <div>
            <p className="body-base">Body Base - 16px Regular</p>
            <p className="text-xs text-gray-500">Use for regular paragraphs</p>
          </div>
          <div>
            <p className="body-sm">Body Small - 14px Regular</p>
            <p className="text-xs text-gray-500">Use for helper text</p>
          </div>
          <div>
            <span className="label">LABEL - 12px BOLD UPPERCASE</span>
            <p className="text-xs text-gray-500">Use for labels</p>
          </div>
        </div>
      </Card>

      {/* Color Reference */}
      <Card variant="border" className="p-8">
        <h2 className="heading-2 mb-6">Color Palette</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Primary Colors */}
          <div>
            <div className="w-full h-24 bg-primary-900 rounded-lg mb-2" />
            <p className="font-medium">Primary-900</p>
            <p className="text-xs text-gray-500">#065f46</p>
          </div>
          <div>
            <div className="w-full h-24 bg-primary-700 rounded-lg mb-2" />
            <p className="font-medium">Primary-700</p>
            <p className="text-xs text-gray-500">#15803d</p>
          </div>
          <div>
            <div className="w-full h-24 bg-primary-50 rounded-lg mb-2 border border-gray-200" />
            <p className="font-medium">Primary-50</p>
            <p className="text-xs text-gray-500">#f0fdf4</p>
          </div>

          {/* Status Colors */}
          <div>
            <div className="w-full h-24 bg-green-500 rounded-lg mb-2" />
            <p className="font-medium">Success</p>
            <p className="text-xs text-gray-500">#10b981</p>
          </div>
          <div>
            <div className="w-full h-24 bg-yellow-500 rounded-lg mb-2" />
            <p className="font-medium">Warning</p>
            <p className="text-xs text-gray-500">#f59e0b</p>
          </div>
          <div>
            <div className="w-full h-24 bg-red-500 rounded-lg mb-2" />
            <p className="font-medium">Error</p>
            <p className="text-xs text-gray-500">#ef4444</p>
          </div>
          <div>
            <div className="w-full h-24 bg-blue-500 rounded-lg mb-2" />
            <p className="font-medium">Info</p>
            <p className="text-xs text-gray-500">#06b6d4</p>
          </div>
          <div>
            <div className="w-full h-24 bg-neutral-light rounded-lg mb-2 border border-gray-200" />
            <p className="font-medium">Light</p>
            <p className="text-xs text-gray-500">#f9fafb</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ComponentShowcase;
