import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Mail, MapPin, Phone, Calendar, CheckCircle } from 'lucide-react';
export const Contact = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit the form data to a server
    setFormSubmitted(true);
  };
  return <Layout>
      {/* Contact Hero */}
      <section className="bg-gradient-to-br from-navy-900 to-navy-800 text-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Request a Demo
              </h1>
              <p className="text-xl text-gray-300 mb-6">
                See how AI agents transform your VC workflows. Our team will
                walk you through our platform and answer any questions.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Mail className="text-emerald-400 mr-3" />
                  <a href="mailto:demos@ventureai.com" className="text-gray-300 hover:text-white">
                    demos@ventureai.com
                  </a>
                </div>
                <div className="flex items-center">
                  <Phone className="text-emerald-400 mr-3" />
                  <a href="tel:+14155550199" className="text-gray-300 hover:text-white">
                    (415) 555-0199
                  </a>
                </div>
                <div className="flex items-start">
                  <MapPin className="text-emerald-400 mr-3 mt-1" />
                  <span className="text-gray-300">
                    123 Innovation Street
                    <br />
                    San Francisco, CA 94105
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-8">
              {!formSubmitted ? <form onSubmit={handleSubmit}>
                  <h2 className="text-2xl font-bold text-navy-900 mb-6">
                    Get in Touch
                  </h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                          First Name*
                        </label>
                        <input type="text" id="firstName" name="firstName" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                          Last Name*
                        </label>
                        <input type="text" id="lastName" name="lastName" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Work Email*
                      </label>
                      <input type="email" id="email" name="email" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" />
                    </div>
                    <div>
                      <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                        Company/Firm*
                      </label>
                      <input type="text" id="company" name="company" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" />
                    </div>
                    <div>
                      <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
                        Role
                      </label>
                      <select id="role" name="role" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500">
                        <option value="">Select your role</option>
                        <option value="partner">Partner</option>
                        <option value="associate">Associate</option>
                        <option value="analyst">Analyst</option>
                        <option value="operations">Operations</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                        Message
                      </label>
                      <textarea id="message" name="message" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" placeholder="Tell us about your firm and what you're looking for..."></textarea>
                    </div>
                    <div className="flex items-center">
                      <input type="checkbox" id="subscribe" name="subscribe" className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded" />
                      <label htmlFor="subscribe" className="ml-2 block text-sm text-gray-700">
                        Subscribe to our newsletter for VC insights and AI
                        updates
                      </label>
                    </div>
                    <Button type="submit" className="w-full">
                      Request Demo
                    </Button>
                    <p className="text-xs text-gray-500 mt-4">
                      By submitting this form, you agree to our privacy policy
                      and terms of service.
                    </p>
                  </div>
                </form> : <div className="text-center py-8">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-navy-900 mb-2">
                    Thank You!
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Your demo request has been received. A member of our team
                    will contact you within 24 hours to schedule your
                    personalized demo.
                  </p>
                  <Button variant="outline" onClick={() => setFormSubmitted(false)} className="mx-auto">
                    Submit Another Request
                  </Button>
                </div>}
            </div>
          </div>
        </div>
      </section>
      {/* Calendar Section */}
      <section className="py-20 px-6 md:px-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-6">
                Schedule Your Demo
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Choose a time that works for you, and our team will walk you
                through how VentureAI can transform your investment process.
              </p>
              <div className="bg-white p-6 rounded-lg shadow-sm mb-6">
                <div className="flex items-center mb-4">
                  <Calendar className="text-emerald-600 mr-3" />
                  <h3 className="text-lg font-medium text-navy-900">
                    Available Demo Times
                  </h3>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-center justify-between p-3 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer">
                    <span className="font-medium">Tuesday, Oct 10</span>
                    <span className="text-gray-600">10:00 AM PT</span>
                  </li>
                  <li className="flex items-center justify-between p-3 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer">
                    <span className="font-medium">Wednesday, Oct 11</span>
                    <span className="text-gray-600">1:00 PM PT</span>
                  </li>
                  <li className="flex items-center justify-between p-3 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer">
                    <span className="font-medium">Thursday, Oct 12</span>
                    <span className="text-gray-600">11:30 AM PT</span>
                  </li>
                  <li className="flex items-center justify-between p-3 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer">
                    <span className="font-medium">Friday, Oct 13</span>
                    <span className="text-gray-600">2:00 PM PT</span>
                  </li>
                </ul>
                <p className="text-sm text-gray-500 mt-4">
                  Can't find a suitable time? Contact us directly to arrange a
                  custom demo time.
                </p>
              </div>
            </div>
            <div>
              <div className="bg-white rounded-xl p-6 shadow-md">
                <img src="https://images.unsplash.com/photo-1531973576160-7125cd663d86?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" alt="Team meeting with client" className="rounded-lg w-full mb-6" />
                <h3 className="text-xl font-bold text-navy-900 mb-3">
                  What to Expect in Your Demo
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">
                      <span className="font-medium text-navy-900">
                        Personalized walkthrough
                      </span>{' '}
                      of the VentureAI platform tailored to your firm's needs
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">
                      <span className="font-medium text-navy-900">
                        Live demonstration
                      </span>{' '}
                      of AI agents analyzing real startup data
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">
                      <span className="font-medium text-navy-900">
                        Q&A session
                      </span>{' '}
                      with our product specialists to address your specific
                      questions
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-emerald-500 mr-3 mt-0.5" />
                    <span className="text-gray-600">
                      <span className="font-medium text-navy-900">
                        Implementation roadmap
                      </span>{' '}
                      showing how VentureAI can integrate with your existing
                      workflows
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Trust Logos */}
      <section className="py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-navy-900 mb-8 text-center">
            Trusted by Leading Venture Capital Firms
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-70">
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
            <div className="flex justify-center">
              <div className="h-12 w-32 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>
      </section>
      {/* FAQ */}
      <section className="py-16 px-6 md:px-12 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-navy-900 mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-navy-900 mb-2">
                How long does a typical demo take?
              </h3>
              <p className="text-gray-600">
                Our standard demo takes approximately 45 minutes, including time
                for questions. We can adjust the length based on your
                availability and areas of interest.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-navy-900 mb-2">
                Who should attend the demo from our team?
              </h3>
              <p className="text-gray-600">
                We recommend including decision-makers and team members who will
                be using the platform daily. This typically includes partners,
                associates, and operations team members involved in deal
                sourcing and due diligence.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-lg font-bold text-navy-900 mb-2">
                Can we test the platform with our own data?
              </h3>
              <p className="text-gray-600">
                Yes! After the initial demo, we offer a 14-day pilot program
                where you can use the platform with your own data. This helps
                you see exactly how VentureAI would work in your specific
                environment.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>;
};