'use client'

import React, { useEffect } from 'react'
import { useInvestmentStore } from '@/lib/store/investmentStore'

export default function SimpleDashboard() {
  const { 
    priceHistory, 
    currentPrice, 
    generateSampleData,
    analyzeMarketRegime,
    regimeAnalysis 
  } = useInvestmentStore()

  useEffect(() => {
    generateSampleData()
  }, [])

  useEffect(() => {
    if (priceHistory.length > 0) {
      analyzeMarketRegime()
    }
  }, [priceHistory])

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Complexity Economics Investment Insights
      </h1>
      <p className="text-gray-600 mb-8">
        Investment analysis using complexity economics principles
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Current Price</h2>
          <p className="text-3xl font-bold text-blue-600">
            ${currentPrice ? currentPrice.toFixed(2) : '100.00'}
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Market Regime</h2>
          <p className="text-3xl font-bold text-green-600">
            {regimeAnalysis ? regimeAnalysis.currentRegime : 'Loading...'}
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-2">Complexity Score</h2>
          <p className="text-3xl font-bold text-orange-600">
            {regimeAnalysis ? regimeAnalysis.complexityScore.toFixed(0) : '--'}
          </p>
        </div>
      </div>
      
      <div className="mt-8">
        <button 
          onClick={generateSampleData}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Generate New Market Data
        </button>
      </div>
      
      {regimeAnalysis && regimeAnalysis.signals.length > 0 && (
        <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <h3 className="font-semibold mb-2">Active Signals:</h3>
          {regimeAnalysis.signals.map((signal, idx) => (
            <div key={idx} className="mt-2">
              <span className={`inline-block px-2 py-1 rounded text-xs font-semibold mr-2 ${
                signal.type === 'buy' ? 'bg-green-100 text-green-800' :
                signal.type === 'sell' ? 'bg-red-100 text-red-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {signal.type.toUpperCase()}
              </span>
              {signal.reason}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}