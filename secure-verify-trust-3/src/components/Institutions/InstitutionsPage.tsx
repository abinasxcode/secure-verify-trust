import React, { useState } from 'react';
import { Building, Upload, Database, Settings, Users, BarChart3 } from 'lucide-react';

const InstitutionsPage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'bulk-upload', label: 'Bulk Upload', icon: Upload },
    { id: 'api-integration', label: 'API Integration', icon: Database },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  const institutions = [
    {
      name: "Tech University",
      image: "https://d64gsuwffb70l.cloudfront.net/68c9b8b2d4fbb7c4ef12287d_1758050527317_964963a2.webp",
      students: "15,000+",
      certificates: "45,000+",
      status: "Active"
    },
    {
      name: "State College",
      image: "https://d64gsuwffb70l.cloudfront.net/68c9b8b2d4fbb7c4ef12287d_1758050529247_757888a0.webp",
      students: "8,500+",
      certificates: "25,000+",
      status: "Active"
    },
    {
      name: "Medical Institute",
      image: "https://d64gsuwffb70l.cloudfront.net/68c9b8b2d4fbb7c4ef12287d_1758050531118_f9d7b5f0.webp",
      students: "3,200+",
      certificates: "12,000+",
      status: "Pending"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
          <Building className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">For Institutions</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Empower your institution with secure certificate management and verification capabilities
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-8">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Institutions</p>
                  <p className="text-2xl font-bold text-gray-900">127</p>
                </div>
                <Building className="w-8 h-8 text-blue-500" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Students</p>
                  <p className="text-2xl font-bold text-gray-900">2.1M</p>
                </div>
                <Users className="w-8 h-8 text-green-500" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Certificates Issued</p>
                  <p className="text-2xl font-bold text-gray-900">5.7M</p>
                </div>
                <Database className="w-8 h-8 text-purple-500" />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Verifications Today</p>
                  <p className="text-2xl font-bold text-gray-900">1,247</p>
                </div>
                <BarChart3 className="w-8 h-8 text-orange-500" />
              </div>
            </div>
          </div>

          {/* Partner Institutions */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Partner Institutions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {institutions.map((institution, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <img 
                    src={institution.image} 
                    alt={institution.name}
                    className="w-full h-32 object-cover rounded-lg mb-4"
                  />
                  <h4 className="font-semibold text-gray-800 mb-2">{institution.name}</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>Students: {institution.students}</p>
                    <p>Certificates: {institution.certificates}</p>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                      institution.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {institution.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'bulk-upload' && (
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Bulk Certificate Upload</h3>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
            <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h4 className="text-xl font-semibold text-gray-700 mb-2">Upload Student Records</h4>
            <p className="text-gray-500 mb-4">
              Upload CSV or Excel files with student certificate data
            </p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Choose Files
            </button>
          </div>
          <div className="mt-6 text-sm text-gray-600">
            <p><strong>Supported formats:</strong> CSV, Excel (.xlsx, .xls)</p>
            <p><strong>Required fields:</strong> Student Name, Roll Number, Certificate ID, Degree, Issue Date</p>
          </div>
        </div>
      )}

      {activeTab === 'api-integration' && (
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">API Integration</h3>
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">REST API Endpoint</h4>
              <code className="bg-gray-800 text-green-400 p-2 rounded text-sm block">
                POST https://api.certvalidator.com/v1/certificates/verify
              </code>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Authentication</h4>
              <p className="text-gray-600">Use your institution API key in the Authorization header</p>
            </div>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Generate API Key
            </button>
          </div>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">Institution Settings</h3>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Institution Name</label>
              <input 
                type="text" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Your Institution Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Contact Email</label>
              <input 
                type="email" 
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="admin@institution.edu"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Verification Level</label>
              <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option>Standard Verification</option>
                <option>Enhanced Verification</option>
                <option>Premium Verification</option>
              </select>
            </div>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Save Settings
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstitutionsPage;