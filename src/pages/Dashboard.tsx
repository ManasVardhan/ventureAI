import React, { useState } from 'react';
import { Layout } from '../components/Layout';
import { BarChart2, Search, User, FileText, Briefcase, PieChart, Settings, Bell, ChevronDown, ChevronRight, AlertTriangle, CheckCircle, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
export const Dashboard = () => {
  const [darkMode, setDarkMode] = useState(false);
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  return <Layout>
      <div className={`min-h-screen ${darkMode ? 'bg-navy-900' : 'bg-gray-50'}`}>
        <div className="flex">
          {/* Sidebar */}
          <div className={`w-64 fixed h-screen pt-16 ${darkMode ? 'bg-navy-800' : 'bg-white'} shadow-sm hidden md:block`}>
            <div className="p-6">
              <div className="flex items-center space-x-3 mb-8">
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded flex items-center justify-center">
                  <span className="text-white font-bold text-sm">VA</span>
                </div>
                <span className={`font-bold text-lg ${darkMode ? 'text-white' : 'text-navy-900'}`}>
                  VentureAI
                </span>
              </div>
              <nav>
                <ul className="space-y-1">
                  <li>
                    <a href="#" className={`flex items-center space-x-3 px-4 py-3 rounded-lg ${darkMode ? 'bg-navy-700 text-white' : 'bg-emerald-50 text-emerald-700'}`}>
                      <BarChart2 size={20} />
                      <span className="font-medium">Dashboard</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={`flex items-center space-x-3 px-4 py-3 rounded-lg ${darkMode ? 'text-gray-300 hover:bg-navy-700' : 'text-gray-700 hover:bg-gray-100'}`}>
                      <Search size={20} />
                      <span className="font-medium">Deals</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={`flex items-center space-x-3 px-4 py-3 rounded-lg ${darkMode ? 'text-gray-300 hover:bg-navy-700' : 'text-gray-700 hover:bg-gray-100'}`}>
                      <FileText size={20} />
                      <span className="font-medium">Due Diligence</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={`flex items-center space-x-3 px-4 py-3 rounded-lg ${darkMode ? 'text-gray-300 hover:bg-navy-700' : 'text-gray-700 hover:bg-gray-100'}`}>
                      <Briefcase size={20} />
                      <span className="font-medium">Portfolio</span>
                    </a>
                  </li>
                  <li>
                    <a href="#" className={`flex items-center space-x-3 px-4 py-3 rounded-lg ${darkMode ? 'text-gray-300 hover:bg-navy-700' : 'text-gray-700 hover:bg-gray-100'}`}>
                      <PieChart size={20} />
                      <span className="font-medium">Reports</span>
                    </a>
                  </li>
                  <li className="mt-4 pt-4 border-t border-gray-200">
                    <a href="#" className={`flex items-center space-x-3 px-4 py-3 rounded-lg ${darkMode ? 'text-gray-300 hover:bg-navy-700' : 'text-gray-700 hover:bg-gray-100'}`}>
                      <Settings size={20} />
                      <span className="font-medium">Settings</span>
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
          {/* Main Content */}
          <div className="md:ml-64 w-full">
            {/* Top Navigation */}
            <div className={`fixed z-10 w-full md:w-[calc(100%-16rem)] h-16 flex items-center justify-between px-6 ${darkMode ? 'bg-navy-800 text-white' : 'bg-white text-navy-900'} shadow-sm`}>
              <div className="flex items-center">
                <h1 className="text-xl font-bold">Dashboard</h1>
              </div>
              <div className="flex items-center space-x-4">
                <button onClick={toggleDarkMode} className={`px-3 py-1 rounded-md text-sm ${darkMode ? 'bg-navy-700 text-white' : 'bg-gray-100 text-gray-700'}`}>
                  {darkMode ? 'Light Mode' : 'Dark Mode'}
                </button>
                <button className="relative">
                  <Bell size={20} className={darkMode ? 'text-gray-300' : 'text-gray-600'} />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    3
                  </span>
                </button>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center">
                    <User size={16} className="text-emerald-600" />
                  </div>
                  <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    John D.
                  </span>
                  <ChevronDown size={16} className={darkMode ? 'text-gray-300' : 'text-gray-600'} />
                </div>
              </div>
            </div>
            {/* Dashboard Content */}
            <div className="pt-24 px-6 pb-12">
              {/* AI Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className={`rounded-xl ${darkMode ? 'bg-navy-800 text-white' : 'bg-white text-navy-900'} p-6 shadow-sm`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-lg">Portfolio Health</h3>
                    <div className={`px-2 py-1 rounded text-xs font-medium ${darkMode ? 'bg-emerald-900 text-emerald-300' : 'bg-emerald-100 text-emerald-700'}`}>
                      Good
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl font-bold">87</div>
                    <div className={`flex items-center ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                      <ArrowUpRight size={20} />
                      <span className="ml-1">+4.2%</span>
                    </div>
                  </div>
                  <p className={`mt-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Overall portfolio health score based on AI analysis
                  </p>
                </div>
                <div className={`rounded-xl ${darkMode ? 'bg-navy-800 text-white' : 'bg-white text-navy-900'} p-6 shadow-sm`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-lg">
                      New Deal Opportunities
                    </h3>
                    <ChevronRight size={20} className={darkMode ? 'text-gray-400' : 'text-gray-500'} />
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl font-bold">16</div>
                    <div className={`flex items-center ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                      <ArrowUpRight size={20} />
                      <span className="ml-1">+8</span>
                    </div>
                  </div>
                  <p className={`mt-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    New high-potential startups identified this week
                  </p>
                </div>
                <div className={`rounded-xl ${darkMode ? 'bg-navy-800 text-white' : 'bg-white text-navy-900'} p-6 shadow-sm`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-lg">Risk Alerts</h3>
                    <div className={`px-2 py-1 rounded text-xs font-medium ${darkMode ? 'bg-amber-900 text-amber-300' : 'bg-amber-100 text-amber-700'}`}>
                      3 Alerts
                    </div>
                  </div>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <AlertTriangle size={16} className={`mr-2 ${darkMode ? 'text-amber-400' : 'text-amber-500'}`} />
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        TechFlow funding delay risk
                      </span>
                    </li>
                    <li className="flex items-center">
                      <AlertTriangle size={16} className={`mr-2 ${darkMode ? 'text-amber-400' : 'text-amber-500'}`} />
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        DataSync market competition alert
                      </span>
                    </li>
                    <li className="flex items-center">
                      <AlertTriangle size={16} className={`mr-2 ${darkMode ? 'text-red-400' : 'text-red-500'}`} />
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                        NuroAI leadership change
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              {/* Deal Pipeline Chart */}
              <div className={`rounded-xl ${darkMode ? 'bg-navy-800 text-white' : 'bg-white text-navy-900'} p-6 shadow-sm mb-8`}>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-lg">Deal Pipeline</h3>
                  <div className="flex items-center space-x-2">
                    <select className={`text-sm rounded-md border ${darkMode ? 'bg-navy-700 border-navy-600 text-gray-300' : 'bg-white border-gray-300 text-gray-700'} px-3 py-1`}>
                      <option>Last 30 Days</option>
                      <option>Last Quarter</option>
                      <option>Year to Date</option>
                    </select>
                  </div>
                </div>
                <div className="h-64">
                  {/* Bar chart placeholder */}
                  <div className="flex h-full items-end space-x-6 pt-5">
                    <div className="flex flex-col items-center space-y-2 w-full">
                      <div className={`w-full h-[15%] ${darkMode ? 'bg-emerald-800' : 'bg-emerald-200'} rounded-t`}></div>
                      <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Sourced
                      </span>
                      <span className="text-sm font-medium">124</span>
                    </div>
                    <div className="flex flex-col items-center space-y-2 w-full">
                      <div className={`w-full h-[30%] ${darkMode ? 'bg-emerald-700' : 'bg-emerald-300'} rounded-t`}></div>
                      <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Screening
                      </span>
                      <span className="text-sm font-medium">86</span>
                    </div>
                    <div className="flex flex-col items-center space-y-2 w-full">
                      <div className={`w-full h-[20%] ${darkMode ? 'bg-emerald-600' : 'bg-emerald-400'} rounded-t`}></div>
                      <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Due Diligence
                      </span>
                      <span className="text-sm font-medium">42</span>
                    </div>
                    <div className="flex flex-col items-center space-y-2 w-full">
                      <div className={`w-full h-[12%] ${darkMode ? 'bg-emerald-500' : 'bg-emerald-500'} rounded-t`}></div>
                      <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Term Sheet
                      </span>
                      <span className="text-sm font-medium">18</span>
                    </div>
                    <div className="flex flex-col items-center space-y-2 w-full">
                      <div className={`w-full h-[8%] ${darkMode ? 'bg-emerald-400' : 'bg-emerald-600'} rounded-t`}></div>
                      <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Closing
                      </span>
                      <span className="text-sm font-medium">9</span>
                    </div>
                    <div className="flex flex-col items-center space-y-2 w-full">
                      <div className={`w-full h-[5%] ${darkMode ? 'bg-emerald-300' : 'bg-emerald-700'} rounded-t`}></div>
                      <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Closed
                      </span>
                      <span className="text-sm font-medium">4</span>
                    </div>
                  </div>
                </div>
              </div>
              {/* Portfolio Growth & AI-Verified Deals */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Portfolio Growth */}
                <div className={`rounded-xl ${darkMode ? 'bg-navy-800 text-white' : 'bg-white text-navy-900'} p-6 shadow-sm`}>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg">Portfolio Growth</h3>
                    <div className="flex items-center space-x-2">
                      <select className={`text-sm rounded-md border ${darkMode ? 'bg-navy-700 border-navy-600 text-gray-300' : 'bg-white border-gray-300 text-gray-700'} px-3 py-1`}>
                        <option>Last 12 Months</option>
                        <option>Last 24 Months</option>
                        <option>All Time</option>
                      </select>
                    </div>
                  </div>
                  <div className="h-64">
                    {/* Line chart placeholder */}
                    <div className="relative h-full w-full">
                      <div className="absolute bottom-0 left-0 w-full h-px bg-gray-200"></div>
                      <div className="absolute top-0 left-0 h-full w-px bg-gray-200"></div>
                      <svg className="w-full h-full" viewBox="0 0 300 150" preserveAspectRatio="none">
                        <path d="M0,150 L20,135 L40,140 L60,130 L80,125 L100,115 L120,100 L140,90 L160,85 L180,70 L200,65 L220,55 L240,40 L260,35 L280,25 L300,10" fill="none" stroke={darkMode ? '#10B981' : '#059669'} strokeWidth="2" />
                        <path d="M0,150 L20,135 L40,140 L60,130 L80,125 L100,115 L120,100 L140,90 L160,85 L180,70 L200,65 L220,55 L240,40 L260,35 L280,25 L300,10 L300,150 L0,150" fill={darkMode ? 'rgba(16, 185, 129, 0.1)' : 'rgba(5, 150, 105, 0.1)'} />
                      </svg>
                    </div>
                  </div>
                </div>
                {/* AI-Verified Deals */}
                <div className={`rounded-xl ${darkMode ? 'bg-navy-800 text-white' : 'bg-white text-navy-900'} p-6 shadow-sm`}>
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg">
                      Recent AI-Verified Deals
                    </h3>
                    <a href="#" className={`text-sm font-medium ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                      View All
                    </a>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full">
                      <thead>
                        <tr>
                          <th className={`text-left text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider pb-3`}>
                            Company
                          </th>
                          <th className={`text-left text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider pb-3`}>
                            Sector
                          </th>
                          <th className={`text-left text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider pb-3`}>
                            AI Score
                          </th>
                          <th className={`text-left text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} uppercase tracking-wider pb-3`}>
                            Status
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="py-2">
                            <div className="flex items-center">
                              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mr-3">
                                <span className="text-purple-600 font-medium text-xs">
                                  NX
                                </span>
                              </div>
                              <span className="font-medium">NuroXpert</span>
                            </div>
                          </td>
                          <td className="py-2">
                            <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                              AI Healthcare
                            </span>
                          </td>
                          <td className="py-2">
                            <span className="font-medium">94%</span>
                          </td>
                          <td className="py-2">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${darkMode ? 'bg-emerald-900 text-emerald-300' : 'bg-emerald-100 text-emerald-700'}`}>
                              Recommended
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2">
                            <div className="flex items-center">
                              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                                <span className="text-blue-600 font-medium text-xs">
                                  QD
                                </span>
                              </div>
                              <span className="font-medium">QuantumDrive</span>
                            </div>
                          </td>
                          <td className="py-2">
                            <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                              Quantum Computing
                            </span>
                          </td>
                          <td className="py-2">
                            <span className="font-medium">88%</span>
                          </td>
                          <td className="py-2">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${darkMode ? 'bg-emerald-900 text-emerald-300' : 'bg-emerald-100 text-emerald-700'}`}>
                              Recommended
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2">
                            <div className="flex items-center">
                              <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mr-3">
                                <span className="text-amber-600 font-medium text-xs">
                                  SF
                                </span>
                              </div>
                              <span className="font-medium">SustainFlow</span>
                            </div>
                          </td>
                          <td className="py-2">
                            <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                              CleanTech
                            </span>
                          </td>
                          <td className="py-2">
                            <span className="font-medium">76%</span>
                          </td>
                          <td className="py-2">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${darkMode ? 'bg-amber-900 text-amber-300' : 'bg-amber-100 text-amber-700'}`}>
                              Review
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2">
                            <div className="flex items-center">
                              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-3">
                                <span className="text-red-600 font-medium text-xs">
                                  CV
                                </span>
                              </div>
                              <span className="font-medium">CryptoVault</span>
                            </div>
                          </td>
                          <td className="py-2">
                            <span className={darkMode ? 'text-gray-300' : 'text-gray-600'}>
                              Blockchain
                            </span>
                          </td>
                          <td className="py-2">
                            <span className="font-medium">62%</span>
                          </td>
                          <td className="py-2">
                            <span className={`px-2 py-1 rounded text-xs font-medium ${darkMode ? 'bg-red-900 text-red-300' : 'bg-red-100 text-red-700'}`}>
                              Caution
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Demo Notice */}
        <div className="fixed bottom-0 left-0 w-full bg-gradient-to-r from-emerald-600 to-emerald-800 text-white py-4 px-6 flex justify-between items-center">
          <div>
            <p className="font-medium">
              This is a product demo. Ready to see how it works with your data?
            </p>
          </div>
          <div className="flex gap-4">
            <Link to="/pricing">
              <Button variant="outline" className="border-white text-white hover:bg-white/10">
                View Pricing
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary">Request a Demo</Button>
            </Link>
          </div>
        </div>
      </div>
    </Layout>;
};