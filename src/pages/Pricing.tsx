import React from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Check, X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
export const Pricing = () => {
  return <Layout>
      {/* Pricing Header */}
      <section className="bg-gradient-to-br from-navy-900 to-navy-800 text-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Pricing Plans for Every VC Firm
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Choose the right plan for your team's needs. All plans include our
            core AI technology.
          </p>
        </div>
      </section>
      {/* Pricing Tiers */}
      <section className="py-20 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Starter Tier */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-all hover:shadow-md">
              <div className="p-8 border-b border-gray-100">
                <h3 className="text-xl font-bold text-navy-900 mb-2">
                  Starter
                </h3>
                <p className="text-gray-600 mb-6">
                  For early-stage VC firms looking to enhance deal sourcing.
                </p>
                <div className="flex items-end mb-6">
                  <span className="text-4xl font-bold text-navy-900">$499</span>
                  <span className="text-gray-500 ml-2 mb-1">/month</span>
                </div>
                <Link to="/contact" className="block w-full">
                  <Button variant="outline" className="w-full">
                    Request a Demo
                  </Button>
                </Link>
              </div>
              <div className="p-8">
                <p className="font-medium text-navy-900 mb-4">Includes:</p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">AI deal sourcing</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">Basic market analysis</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">
                      Up to 50 startup profiles/month
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">
                      Email alerts for new opportunities
                    </span>
                  </li>
                  <li className="flex items-start">
                    <X className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                    <span className="text-gray-400">
                      Due diligence automation
                    </span>
                  </li>
                  <li className="flex items-start">
                    <X className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                    <span className="text-gray-400">Portfolio monitoring</span>
                  </li>
                  <li className="flex items-start">
                    <X className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                    <span className="text-gray-400">Custom AI agents</span>
                  </li>
                </ul>
              </div>
            </div>
            {/* Professional Tier (Highlighted) */}
            <div className="bg-white rounded-xl border-2 border-emerald-500 shadow-md overflow-hidden relative transform scale-105 z-10">
              <div className="absolute top-0 left-0 w-full bg-emerald-500 text-white text-center py-2 font-medium text-sm">
                Most Popular
              </div>
              <div className="p-8 border-b border-gray-100 pt-12">
                <h3 className="text-xl font-bold text-navy-900 mb-2">
                  Professional
                </h3>
                <p className="text-gray-600 mb-6">
                  For established firms focusing on efficient deal evaluation.
                </p>
                <div className="flex items-end mb-6">
                  <span className="text-4xl font-bold text-navy-900">
                    $1,499
                  </span>
                  <span className="text-gray-500 ml-2 mb-1">/month</span>
                </div>
                <Link to="/contact" className="block w-full">
                  <Button className="w-full">Request a Demo</Button>
                </Link>
              </div>
              <div className="p-8">
                <p className="font-medium text-navy-900 mb-4">
                  Everything in Starter, plus:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">
                      Full due diligence automation
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">Competitive analysis</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">
                      Unlimited startup profiles
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">
                      Financial projection analysis
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">
                      Basic portfolio monitoring
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">5 team member seats</span>
                  </li>
                  <li className="flex items-start">
                    <X className="h-5 w-5 text-gray-400 mr-3 mt-0.5" />
                    <span className="text-gray-400">Custom AI agents</span>
                  </li>
                </ul>
              </div>
            </div>
            {/* Enterprise Tier */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-all hover:shadow-md">
              <div className="p-8 border-b border-gray-100">
                <h3 className="text-xl font-bold text-navy-900 mb-2">
                  Enterprise
                </h3>
                <p className="text-gray-600 mb-6">
                  For larger firms requiring comprehensive AI solutions.
                </p>
                <div className="flex items-end mb-6">
                  <span className="text-4xl font-bold text-navy-900">
                    $3,999
                  </span>
                  <span className="text-gray-500 ml-2 mb-1">/month</span>
                </div>
                <Link to="/contact" className="block w-full">
                  <Button variant="outline" className="w-full">
                    Request a Demo
                  </Button>
                </Link>
              </div>
              <div className="p-8">
                <p className="font-medium text-navy-900 mb-4">
                  Everything in Professional, plus:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">
                      Complete AI portfolio management
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">Custom AI agents</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">
                      Advanced predictive analytics
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">
                      Dedicated account manager
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">API access</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">
                      Unlimited team member seats
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">Custom integrations</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Feature Comparison */}
      <section className="py-20 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">
            Compare Features
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-xl shadow-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-4 px-6 text-left text-navy-900 font-bold">
                    Feature
                  </th>
                  <th className="py-4 px-6 text-center text-navy-900 font-bold">
                    Starter
                  </th>
                  <th className="py-4 px-6 text-center text-emerald-600 font-bold">
                    Professional
                  </th>
                  <th className="py-4 px-6 text-center text-navy-900 font-bold">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 text-navy-800 font-medium">
                    AI Deal Sourcing
                  </td>
                  <td className="py-4 px-6 text-center">
                    <Check className="h-5 w-5 text-emerald-500 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center bg-emerald-50">
                    <Check className="h-5 w-5 text-emerald-500 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center">
                    <Check className="h-5 w-5 text-emerald-500 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 text-navy-800 font-medium">
                    Monthly Startup Profiles
                  </td>
                  <td className="py-4 px-6 text-center text-gray-600">50</td>
                  <td className="py-4 px-6 text-center bg-emerald-50 text-navy-900 font-medium">
                    Unlimited
                  </td>
                  <td className="py-4 px-6 text-center text-navy-900 font-medium">
                    Unlimited
                  </td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 text-navy-800 font-medium">
                    Due Diligence Automation
                  </td>
                  <td className="py-4 px-6 text-center">
                    <X className="h-5 w-5 text-gray-400 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center bg-emerald-50">
                    <Check className="h-5 w-5 text-emerald-500 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center">
                    <Check className="h-5 w-5 text-emerald-500 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 text-navy-800 font-medium">
                    Portfolio Monitoring
                  </td>
                  <td className="py-4 px-6 text-center">
                    <X className="h-5 w-5 text-gray-400 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center bg-emerald-50">Basic</td>
                  <td className="py-4 px-6 text-center text-navy-900 font-medium">
                    Advanced
                  </td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 text-navy-800 font-medium">
                    Team Members
                  </td>
                  <td className="py-4 px-6 text-center text-gray-600">2</td>
                  <td className="py-4 px-6 text-center bg-emerald-50 text-gray-600">
                    5
                  </td>
                  <td className="py-4 px-6 text-center text-navy-900 font-medium">
                    Unlimited
                  </td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 text-navy-800 font-medium">
                    Custom AI Agents
                  </td>
                  <td className="py-4 px-6 text-center">
                    <X className="h-5 w-5 text-gray-400 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center bg-emerald-50">
                    <X className="h-5 w-5 text-gray-400 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center">
                    <Check className="h-5 w-5 text-emerald-500 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 text-navy-800 font-medium">
                    API Access
                  </td>
                  <td className="py-4 px-6 text-center">
                    <X className="h-5 w-5 text-gray-400 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center bg-emerald-50">
                    <X className="h-5 w-5 text-gray-400 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center">
                    <Check className="h-5 w-5 text-emerald-500 mx-auto" />
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 text-navy-800 font-medium">
                    Dedicated Account Manager
                  </td>
                  <td className="py-4 px-6 text-center">
                    <X className="h-5 w-5 text-gray-400 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center bg-emerald-50">
                    <X className="h-5 w-5 text-gray-400 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center">
                    <Check className="h-5 w-5 text-emerald-500 mx-auto" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      {/* FAQ Section */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-navy-900 mb-2">
                Can I switch plans as my firm grows?
              </h3>
              <p className="text-gray-600">
                Absolutely! You can upgrade or downgrade your plan at any time.
                When upgrading, you'll get immediate access to additional
                features. Changes to your billing will be prorated for the
                remainder of your billing cycle.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-navy-900 mb-2">
                How secure is my firm's data?
              </h3>
              <p className="text-gray-600">
                We take security extremely seriously. All data is encrypted both
                in transit and at rest. We use enterprise-grade security
                measures and comply with SOC 2 standards. Your data is never
                shared with third parties, and our AI models are trained on
                anonymized data.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-navy-900 mb-2">
                Do you offer custom integrations?
              </h3>
              <p className="text-gray-600">
                Yes, our Enterprise plan includes custom integrations with your
                existing tools and systems. We can integrate with most popular
                CRM systems, data rooms, financial software, and other
                VC-specific tools. Custom integrations are developed in
                collaboration with your IT team.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-navy-900 mb-2">
                What kind of support is included?
              </h3>
              <p className="text-gray-600">
                All plans include email support with a 24-hour response time.
                Professional plans add priority email support and scheduled
                video calls. Enterprise plans include a dedicated account
                manager, priority support with a 4-hour response time, and
                regular check-in calls.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-20 px-6 md:px-12 bg-gradient-to-br from-navy-900 to-navy-800 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to transform your investment process?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Contact us for a personalized demo and see how VentureAI can work
            for your firm.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact">
              <Button size="lg">Request a Demo</Button>
            </Link>
            <Link to="/contact" className="inline-flex items-center text-emerald-400 hover:text-emerald-300 font-medium">
              Contact Sales <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>;
};