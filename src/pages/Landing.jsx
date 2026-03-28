import React from 'react';
import { Button } from '../components/UIComponents';
import { SimpleLayout } from '../components/LayoutComponents';

// Landing/Home Page
export const Landing = () => {
  return (
    <SimpleLayout>
      {/* Hero Section - Premium */}
      <section className="relative py-32 px-4 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-blue-50 -z-10"></div>
        
        <div className="max-w-5xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <span className="px-4 py-1.5 bg-emerald-100 text-emerald-700 text-sm font-semibold rounded-full border border-emerald-200">
              🎉 Welcome to the Future of Startup Investments
            </span>
          </div>

          {/* Main Headline */}
          <h1 className="text-6xl md:text-7xl font-bold text-center text-gray-900 mb-6 leading-tight">
            Connect with the
            <span className="block bg-gradient-to-r from-emerald-700 via-emerald-600 to-emerald-500 bg-clip-text text-transparent">
              Right Investors
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-center text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Investora is the premier platform connecting innovative founders with experienced investors. 
            Access funding, mentorship, and a thriving community of changemakers.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button variant="primary" size="lg" className="text-lg">
              🚀 Join as Founder
            </Button>
            <Button variant="outline" size="lg" className="text-lg">
              💰 Join as Investor
            </Button>
          </div>

          {/* Social Proof */}
          <div className="flex flex-col sm:flex-row gap-8 justify-center text-center py-8 border-t border-b border-emerald-200">
            <div>
              <p className="text-3xl font-bold text-emerald-700">2,500+</p>
              <p className="text-gray-600 text-sm mt-1">Active Startups</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-emerald-700">$850M+</p>
              <p className="text-gray-600 text-sm mt-1">Funded</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-emerald-700">12K+</p>
              <p className="text-gray-600 text-sm mt-1">Investors</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Premium Grid */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-emerald-600 text-sm font-semibold uppercase tracking-wide">Features</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A comprehensive platform designed for modern startup investing
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎯',
                title: 'Smart Matching',
                description: 'AI-powered algorithm matches startups with investors aligned to your goals and stage.',
              },
              {
                icon: '📊',
                title: 'Real-time Analytics',
                description: 'Track portfolio performance with comprehensive dashboards and insightful metrics.',
              },
              {
                icon: '🤝',
                title: 'Seamless Communication',
                description: 'Built-in messaging, video calls, and scheduling for efficient collaboration.',
              },
              {
                icon: '📁',
                title: 'Pitch Management',
                description: 'Organize and share pitch decks with secure document management.',
              },
              {
                icon: '✅',
                title: 'Verified Community',
                description: 'Connect with verified members in a trusted, professional environment.',
              },
              {
                icon: '🏆',
                title: 'Success Stories',
                description: 'Join thousands of successful investments and founding partnerships.',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group relative p-8 rounded-xl border border-emerald-200 bg-white hover:border-emerald-400 hover:shadow-lg transition-all duration-300"
              >
                <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </span>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Interactive Timeline */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-emerald-600 text-sm font-semibold uppercase tracking-wide">Process</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Get Started in Minutes
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Simple, transparent, and designed for your success
            </p>
          </div>

          {/* Two Column Layout */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* For Startups */}
            <div>
              <div className="flex items-center mb-8">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center mr-4">
                  🚀
                </div>
                <h3 className="text-2xl font-bold text-gray-900">For Startup Founders</h3>
              </div>
              <div className="space-y-6">
                {[
                  {
                    step: '1',
                    title: 'Create Your Profile',
                    desc: 'Set up your profile with company details, team info, and funding goals.',
                  },
                  {
                    step: '2',
                    title: 'Upload Your Pitch Deck',
                    desc: 'Share your pitch deck and business documents securely.',
                  },
                  {
                    step: '3',
                    title: 'Connect with Investors',
                    desc: 'Browse and connect with investors interested in your industry.',
                  },
                  {
                    step: '4',
                    title: 'Close Your Funding',
                    desc: 'Negotiate terms and secure investment through our platform.',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-emerald-600 text-white font-bold">
                        {item.step}
                      </div>
                    </div>
                    <div className="flex-grow">
                      <p className="font-semibold text-gray-900">{item.title}</p>
                      <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="primary" className="w-full mt-8">
                Join as Founder
              </Button>
            </div>

            {/* For Investors */}
            <div>
              <div className="flex items-center mb-8">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center mr-4">
                  💰
                </div>
                <h3 className="text-2xl font-bold text-gray-900">For Investors</h3>
              </div>
              <div className="space-y-6">
                {[
                  {
                    step: '1',
                    title: 'Build Your Profile',
                    desc: 'Showcase your investment strategy, portfolio, and investment range.',
                  },
                  {
                    step: '2',
                    title: 'Explore Startups',
                    desc: 'Browse verified startups across industries and funding stages.',
                  },
                  {
                    step: '3',
                    title: 'Review & Analyze',
                    desc: 'Access detailed analytics, pitch decks, and performance metrics.',
                  },
                  {
                    step: '4',
                    title: 'Make Investments',
                    desc: 'Schedule meetings, negotiate, and finalize investments.',
                  },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-emerald-600 text-white font-bold">
                        {item.step}
                      </div>
                    </div>
                    <div className="flex-grow">
                      <p className="font-semibold text-gray-900">{item.title}</p>
                      <p className="text-gray-600 text-sm mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-8">
                Join as Investor
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Social Proof */}
      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-emerald-600 text-sm font-semibold uppercase tracking-wide">Success Stories</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join thousands of founders and investors who've built successful partnerships on Investora
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "Investora connected us with the perfect seed round investors in just 3 weeks. The platform is transparent and easy to use.",
                author: 'Alex Chen',
                role: 'Founder & CEO, TechFlow',
                avatar: '👨‍💼',
                rating: 5,
              },
              {
                quote: "As an investor, this platform saves me hours of due diligence. The quality of startups is exceptional.",
                author: 'Sarah Williams',
                role: 'Partner, Venture Capital Group',
                avatar: '👩‍💼',
                rating: 5,
              },
              {
                quote: "The community, the tools, and the support team make Investora the best platform for startups. Highly recommended!",
                author: 'Michael Kumar',
                role: 'Founder & CTO, HealthSync',
                avatar: '👨‍💻',
                rating: 5,
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-yellow-400">★</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-gray-700 mb-6 italic">"{testimonial.quote}"</p>

                {/* Author */}
                <div className="flex items-center">
                  <span className="text-3xl mr-3">{testimonial.avatar}</span>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.author}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - Premium Section */}
      <section className="py-24 px-4 bg-gradient-to-br from-emerald-700 via-emerald-600 to-emerald-800 text-white relative overflow-hidden">
        {/* Background accent */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -ml-48 -mb-48"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-emerald-100 mb-12 max-w-2xl mx-auto">
            Join thousands of founders and investors building the future of startup investing. 
            Sign up today and access unlimited opportunities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              variant="primary"
              size="lg"
              className="bg-white text-emerald-700 hover:bg-gray-50 px-8 py-3 text-lg"
            >
              Get Started Free
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-emerald-600 px-8 py-3 text-lg"
            >
              Schedule Demo
            </Button>
          </div>

          {/* Trust badges */}
          <div className="pt-8 border-t border-emerald-500 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-emerald-100">
            <div className="flex items-center gap-2">
              <span>✓</span>
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <span>✓</span>
              <span>Enterprise-grade security</span>
            </div>
            <div className="flex items-center gap-2">
              <span>✓</span>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </section>
    </SimpleLayout>
  );
};

export default Landing;
