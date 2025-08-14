'use client'

import React, { useState } from 'react'
import { AVAILABLE_APIS } from '@/lib/services/realSentimentAPIs'
import { ExternalLink, Key, Activity, Clock, CheckCircle, AlertCircle, Info } from 'lucide-react'

export default function APIDocumentation() {
  const [selectedAPI, setSelectedAPI] = useState<string | null>(null)

  const getImplementationIcon = (implementation: string) => {
    switch (implementation) {
      case 'active': return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'demo': return <Activity className="w-4 h-4 text-yellow-600" />
      default: return <AlertCircle className="w-4 h-4 text-gray-400" />
    }
  }

  const getImplementationLabel = (implementation: string) => {
    switch (implementation) {
      case 'active': return 'Live Integration'
      case 'demo': return 'Demo/Simulated'
      default: return 'Needs API Key'
    }
  }

  const getImplementationColor = (implementation: string) => {
    switch (implementation) {
      case 'active': return 'text-green-700 bg-green-100'
      case 'demo': return 'text-yellow-700 bg-yellow-100'
      default: return 'text-gray-700 bg-gray-100'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center mb-2">
          <Info className="w-6 h-6 mr-3 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">Available Sentiment APIs</h2>
        </div>
        <p className="text-gray-600 text-sm">
          Free and low-cost APIs for real-time sentiment analysis and market data
        </p>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {AVAILABLE_APIS.map((api) => (
            <div 
              key={api.name}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedAPI(selectedAPI === api.name ? null : api.name)}
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{api.name}</h3>
                {getImplementationIcon(api.implementation)}
              </div>
              
              <div className="space-y-2 mb-3">
                <div className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getImplementationColor(api.implementation)}`}>
                  {getImplementationLabel(api.implementation)}
                </div>
                
                <p className="text-sm text-gray-600">{api.description}</p>
                
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {api.freeLimit}
                  </div>
                  {api.keyRequired && (
                    <div className="flex items-center">
                      <Key className="w-3 h-3 mr-1" />
                      API Key Required
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <a 
                  href={api.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 text-sm flex items-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  Visit API <ExternalLink className="w-3 h-3 ml-1" />
                </a>
                <button className="text-xs text-gray-500 hover:text-gray-700">
                  {selectedAPI === api.name ? 'Less' : 'More'}
                </button>
              </div>

              {selectedAPI === api.name && (
                <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
                  <div>
                    <h4 className="font-medium text-sm text-gray-900 mb-1">Data Types</h4>
                    <div className="flex flex-wrap gap-1">
                      {api.dataTypes.map((type, idx) => (
                        <span 
                          key={idx}
                          className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>

                  {api.implementation === 'active' && (
                    <div className="p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center mb-1">
                        <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                        <span className="font-medium text-green-800 text-sm">Currently Active</span>
                      </div>
                      <p className="text-xs text-green-700">
                        This API is integrated and providing real data to the dashboard.
                      </p>
                    </div>
                  )}

                  {api.implementation === 'placeholder' && api.keyRequired && (
                    <div className="p-3 bg-blue-50 rounded-lg">
                      <div className="flex items-center mb-1">
                        <Key className="w-4 h-4 text-blue-600 mr-2" />
                        <span className="font-medium text-blue-800 text-sm">Integration Ready</span>
                      </div>
                      <p className="text-xs text-blue-700">
                        Add your API key to activate this data source.
                      </p>
                    </div>
                  )}

                  {api.implementation === 'demo' && (
                    <div className="p-3 bg-yellow-50 rounded-lg">
                      <div className="flex items-center mb-1">
                        <Activity className="w-4 h-4 text-yellow-600 mr-2" />
                        <span className="font-medium text-yellow-800 text-sm">Demo Data</span>
                      </div>
                      <p className="text-xs text-yellow-700">
                        Currently using simulated data. Real integration possible.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Integration Instructions */}
        <div className="mt-8 p-6 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-4">Integration Status Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-1">
                {AVAILABLE_APIS.filter(api => api.implementation === 'active').length}
              </div>
              <div className="text-gray-600">Live APIs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600 mb-1">
                {AVAILABLE_APIS.filter(api => api.implementation === 'demo').length}
              </div>
              <div className="text-gray-600">Demo/Simulated</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-600 mb-1">
                {AVAILABLE_APIS.filter(api => api.implementation === 'placeholder').length}
              </div>
              <div className="text-gray-600">Need API Keys</div>
            </div>
          </div>
          
          <div className="mt-4 text-xs text-gray-600">
            <p>
              <strong>Currently Active:</strong> Fear & Greed Index (free, no key required) • 
              <strong> Available:</strong> Google Trends, NewsAPI, Alpha Vantage, Finnhub, and more
            </p>
            <p className="mt-2">
              Most APIs offer generous free tiers (25-1000+ requests/day). Add API keys to activate additional data sources.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}