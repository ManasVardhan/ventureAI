import React from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { ArrowRight, CheckCircle, BarChart2, Search, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
export const Home = () => {
  return <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-900 to-navy-800 text-white py-20 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              AI-Powered Automation for Venture Capital
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Streamline deal flow, due diligence, and portfolio management with
              intelligent AI agents.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg">Request Early Access</Button>
              <Link to="/about" className="inline-flex items-center text-emerald-400 hover:text-emerald-300 font-medium">
                Learn more <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-emerald-500/20 to-emerald-700/20 rounded-2xl p-6">
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="AI agents analyzing investment dashboards" className="rounded-xl shadow-lg w-full" />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white p-4 rounded-lg shadow-lg hidden md:block">
              <div className="flex items-center gap-3">
                <div className="bg-emerald-100 p-2 rounded-full">
                  <BarChart2 className="text-emerald-600 h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-navy-900">
                    Deal Flow Up 37%
                  </p>
                  <p className="text-sm text-gray-500">AI-optimized pipeline</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Features Preview Section */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Intelligent Automation for Every VC Workflow
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our AI agents work around the clock to streamline your investment
              process, from deal sourcing to portfolio management.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Search className="text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">
                AI-driven Deal Sourcing
              </h3>
              <p className="text-gray-600 mb-4">
                Discover promising startups before your competitors with AI that
                continuously scans markets and identifies opportunities.
              </p>
              <Link to="/about" className="text-emerald-600 font-medium inline-flex items-center hover:text-emerald-700">
                Learn more <ArrowRight size={16} className="ml-1" />
              </Link>
            </div>
            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Shield className="text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">
                Automated Due Diligence
              </h3>
              <p className="text-gray-600 mb-4">
                Comprehensive reports generated in minutes, not weeks. Our AI
                analyzes financials, market position, and team dynamics.
              </p>
              <Link to="/about" className="text-emerald-600 font-medium inline-flex items-center hover:text-emerald-700">
                Learn more <ArrowRight size={16} className="ml-1" />
              </Link>
            </div>
            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <BarChart2 className="text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">
                Portfolio Performance
              </h3>
              <p className="text-gray-600 mb-4">
                Real-time insights and predictive analytics for your portfolio
                companies, with custom alerts and growth forecasting.
              </p>
              <Link to="/about" className="text-emerald-600 font-medium inline-flex items-center hover:text-emerald-700">
                Learn more <ArrowRight size={16} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* Social Proof */}
      <section className="bg-gray-50 py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">
              Trusted by Leading VC Firms
            </h2>
            <p className="text-gray-600">
              Join the growing community of firms using VentureAI to transform
              their investment process.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-70">
            <div className="flex justify-center">
              <div className="h-12 w-32 bg-gray-300 rounded"></div>
            </div>
            <div className="flex justify-center">
              <div className="h-12 w-32 bg-gray-300 rounded"></div>
            </div>
            <div className="flex justify-center">
              <div className="h-12 w-32 bg-gray-300 rounded"></div>
            </div>
            <div className="flex justify-center">
              <div className="h-12 w-32 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 bg-gradient-to-br from-navy-800 to-navy-900 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to transform your VC workflow?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-3xl mx-auto">
            Join the early access program and be among the first to experience
            the future of venture capital operations.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact">
              <Button size="lg">Request Early Access</Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline" size="lg">
                View Demo Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>;
};