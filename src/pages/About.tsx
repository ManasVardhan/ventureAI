import React from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { CheckCircle, Search, Shield, BarChart2, FileText, Users, RefreshCw, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
export const About = () => {
  return <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-900 to-navy-800 text-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            AI-Powered Solutions for Venture Capital
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Our intelligent agents transform how VC firms operate, bringing
            automation and insights to every step of the investment process.
          </p>
          <div className="flex justify-center">
            <Link to="/contact">
              <Button size="lg">Schedule a Demo</Button>
            </Link>
          </div>
        </div>
      </section>
      {/* Problem Section */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
                The Challenge: Information Overload in VC
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Venture capital firms are drowning in data. With thousands of
                startups seeking funding and portfolios that need constant
                monitoring, traditional methods are no longer sustainable.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="mr-3 mt-1">
                    <CheckCircle className="h-5 w-5 text-red-500" />
                  </div>
                  <p className="text-gray-600">
                    <span className="font-medium text-navy-900">
                      Manual deal sourcing
                    </span>{' '}
                    results in missed opportunities and inefficient allocation
                    of analyst time
                  </p>
                </li>
                <li className="flex items-start">
                  <div className="mr-3 mt-1">
                    <CheckCircle className="h-5 w-5 text-red-500" />
                  </div>
                  <p className="text-gray-600">
                    <span className="font-medium text-navy-900">
                      Due diligence bottlenecks
                    </span>{' '}
                    slow down investment decisions and create backlogs
                  </p>
                </li>
                <li className="flex items-start">
                  <div className="mr-3 mt-1">
                    <CheckCircle className="h-5 w-5 text-red-500" />
                  </div>
                  <p className="text-gray-600">
                    <span className="font-medium text-navy-900">
                      Portfolio management complexity
                    </span>{' '}
                    increases exponentially with each new investment
                  </p>
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="bg-gray-100 rounded-xl p-6">
                <img src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80" alt="VC firms overwhelmed with data" className="rounded-lg shadow-md w-full" />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Solution Section */}
      <section className="py-20 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="bg-white rounded-xl p-6 shadow-md">
                <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="AI solution for VC workflows" className="rounded-lg w-full" />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
                The Solution: Intelligent AI Agents
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Our AI agents work 24/7 to automate repetitive tasks, surface
                insights, and help your team make better investment decisions
                faster.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="mr-3 mt-1">
                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                  </div>
                  <p className="text-gray-600">
                    <span className="font-medium text-navy-900">
                      Automated deal sourcing
                    </span>{' '}
                    that identifies promising startups based on your investment
                    thesis
                  </p>
                </li>
                <li className="flex items-start">
                  <div className="mr-3 mt-1">
                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                  </div>
                  <p className="text-gray-600">
                    <span className="font-medium text-navy-900">
                      AI-powered due diligence
                    </span>{' '}
                    that analyzes financials, market position, and team dynamics
                  </p>
                </li>
                <li className="flex items-start">
                  <div className="mr-3 mt-1">
                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                  </div>
                  <p className="text-gray-600">
                    <span className="font-medium text-navy-900">
                      Intelligent portfolio monitoring
                    </span>{' '}
                    with predictive analytics and early warning systems
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* Features Section */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Key Features
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our platform is designed to address the unique challenges of
              venture capital firms through specialized AI agents.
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
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 mt-1" />
                  <span>Startup discovery across multiple channels</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 mt-1" />
                  <span>Pattern matching with successful investments</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 mt-1" />
                  <span>Automated outreach and meeting scheduling</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 mt-1" />
                  <span>Market trend analysis and opportunity alerts</span>
                </li>
              </ul>
            </div>
            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <FileText className="text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">
                Automated Due Diligence
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 mt-1" />
                  <span>Financial document analysis and validation</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 mt-1" />
                  <span>Market size and competition assessment</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 mt-1" />
                  <span>Team background and experience verification</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 mt-1" />
                  <span>Risk factor identification and mitigation</span>
                </li>
              </ul>
            </div>
            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="bg-emerald-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <BarChart2 className="text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">
                Portfolio Performance
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 mt-1" />
                  <span>Real-time performance monitoring</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 mt-1" />
                  <span>Predictive growth and risk analytics</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 mt-1" />
                  <span>Automated investor reporting and updates</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-4 w-4 text-emerald-500 mr-2 mt-1" />
                  <span>Strategic advice for portfolio companies</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* How it Works */}
      <section className="py-20 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              How VentureAI Works
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our platform seamlessly integrates with your existing workflow to
              deliver immediate value.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 relative">
              <div className="bg-navy-900 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold absolute -top-5 left-8">
                1
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3 mt-4">
                Integration
              </h3>
              <p className="text-gray-600">
                Connect VentureAI to your existing tools and databases. Our
                platform works with your CRM, data rooms, and financial systems.
              </p>
            </div>
            {/* Step 2 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 relative">
              <div className="bg-navy-900 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold absolute -top-5 left-8">
                2
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3 mt-4">
                Configuration
              </h3>
              <p className="text-gray-600">
                Customize AI agents to match your investment thesis, risk
                tolerance, and workflow preferences. Set up alerts and reporting
                cadence.
              </p>
            </div>
            {/* Step 3 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 relative">
              <div className="bg-navy-900 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold absolute -top-5 left-8">
                3
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3 mt-4">
                Automation
              </h3>
              <p className="text-gray-600">
                Let the AI agents take over repetitive tasks while your team
                focuses on relationship building and strategic decisions.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 bg-gradient-to-br from-emerald-500 to-emerald-700 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to see VentureAI in action?
          </h2>
          <p className="text-lg mb-8 max-w-3xl mx-auto">
            Schedule a personalized demo to see how our AI agents can transform
            your VC firm's operations.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact">
              <Button variant="secondary" size="lg">
                Schedule a Demo
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                View Product Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>;
};