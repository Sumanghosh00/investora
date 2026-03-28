import React, { useState } from 'react';
import { Button } from '../components/UIComponents';
import { SimpleLayout } from '../components/LayoutComponents';

// Register Page
function Register() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    role: '', // 'investor' or 'startup'
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    industry: '',
    agreeToTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const validateStep = () => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.role) newErrors.role = 'Please select your role';
    } else if (step === 2) {
      if (!formData.fullName) newErrors.fullName = 'Full name is required';
      if (!formData.email) newErrors.email = 'Email is required';
      if (!formData.password) newErrors.password = 'Password is required';
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    } else if (step === 3) {
      if (formData.role === 'startup' && !formData.companyName) {
        newErrors.companyName = 'Company name is required';
      }
      if (!formData.agreeToTerms) {
        newErrors.agreeToTerms = 'You must agree to terms and conditions';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep()) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        console.log('Registration attempt:', formData);
        // In real app, make API call
      }, 1500);
    }
  };

  return (
    <SimpleLayout>
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-2xl">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex-1">
                  <div
                    className={`h-1 rounded-full transition-colors ${
                      s <= step ? 'bg-emerald-600' : 'bg-gray-200'
                    }`}
                  ></div>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 text-center">
              Step {step} of 3
            </p>
          </div>

          {/* Form Container */}
          <div className="bg-white rounded-lg border border-emerald-200 p-8 shadow-sm">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Join Investora
              </h1>
              <p className="text-gray-600">
                {step === 1 && 'Choose your role'}
                {step === 2 && 'Create your account'}
                {step === 3 && 'Complete your profile'}
              </p>
            </div>

            {/* Step 1: Role Selection */}
            {step === 1 && (
              <div className="space-y-4">
                {['investor', 'startup'].map((role) => (
                  <label
                    key={role}
                    className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.role === role
                        ? 'border-emerald-600 bg-emerald-50'
                        : 'border-gray-200 hover:border-emerald-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="role"
                      value={role}
                      checked={formData.role === role}
                      onChange={handleChange}
                      className="w-4 h-4 mt-1 cursor-pointer"
                    />
                    <div className="ml-4">
                      <p className="font-semibold text-gray-900">
                        {role === 'investor' ? '💰 I am an Investor' : '🚀 I am a Startup Owner'}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        {role === 'investor'
                          ? 'Looking to invest in promising startups'
                          : 'Building a startup and seeking investment'}
                      </p>
                    </div>
                  </label>
                ))}
                {errors.role && (
                  <p className="text-red-600 text-sm">{errors.role}</p>
                )}
              </div>
            )}

            {/* Step 2: Account Details */}
            {step === 2 && (
              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                    placeholder="John Doe"
                  />
                  {errors.fullName && (
                    <p className="text-red-600 text-xs mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="text-red-600 text-xs mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                    placeholder="••••••••"
                  />
                  {errors.password && (
                    <p className="text-red-600 text-xs mt-1">{errors.password}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                    placeholder="••••••••"
                  />
                  {errors.confirmPassword && (
                    <p className="text-red-600 text-xs mt-1">{errors.confirmPassword}</p>
                  )}
                </div>
              </form>
            )}

            {/* Step 3: Profile Details */}
            {step === 3 && (
              <form className="space-y-5">
                {formData.role === 'startup' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                      placeholder="Your Company Name"
                    />
                    {errors.companyName && (
                      <p className="text-red-600 text-xs mt-1">{errors.companyName}</p>
                    )}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Industry / Interest
                  </label>
                  <select
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition"
                  >
                    <option value="">Select an industry</option>
                    <option value="ai">AI/ML</option>
                    <option value="healthtech">HealthTech</option>
                    <option value="fintech">FinTech</option>
                    <option value="edtech">EdTech</option>
                    <option value="cleantech">CleanTech</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="bg-emerald-50 p-4 rounded-lg border border-emerald-200">
                  <label className="flex items-start">
                    <input
                      type="checkbox"
                      name="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onChange={handleChange}
                      className="w-4 h-4 mt-1 cursor-pointer rounded border-gray-300 text-emerald-700 focus:ring-emerald-500"
                    />
                    <span className="ml-3 text-sm text-gray-700">
                      I agree to the{' '}
                      <a href="/terms" className="text-emerald-700 font-semibold hover:underline">
                        Terms of Service
                      </a>{' '}
                      and{' '}
                      <a href="/privacy" className="text-emerald-700 font-semibold hover:underline">
                        Privacy Policy
                      </a>
                    </span>
                  </label>
                  {errors.agreeToTerms && (
                    <p className="text-red-600 text-xs mt-2">{errors.agreeToTerms}</p>
                  )}
                </div>
              </form>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8">
              {step > 1 && (
                <Button
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                  className="flex-1"
                >
                  Back
                </Button>
              )}
              <Button
                variant="primary"
                onClick={step === 3 ? handleSubmit : handleNext}
                disabled={isLoading}
                className="flex-1"
              >
                {isLoading
                  ? 'Creating Account...'
                  : step === 3
                  ? 'Create Account'
                  : 'Next'}
              </Button>
            </div>

            {/* Sign In Link */}
            <p className="text-center text-sm text-gray-600 mt-6">
              Already have an account?{' '}
              <a href="/login" className="text-emerald-700 font-semibold hover:text-emerald-600">
                Sign in
              </a>
            </p>
          </div>
        </div>
      </div>
    </SimpleLayout>
  );
}

export default Register;
