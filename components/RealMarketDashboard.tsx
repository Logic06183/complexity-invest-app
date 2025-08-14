'use client'

import React, { useEffect, useState } from 'react'
import { useRealMarketStore } from '@/lib/store/realMarketStore'
import { TrendingUp, TrendingDown, AlertTriangle, Activity, RefreshCw, Plus, BarChart3 } from 'lucide-react'
import PriceChartEnhanced from './PriceChartEnhanced'
import SentimentAnalysis from './SentimentAnalysis'
import ComplexityEconomicsGuide from './ComplexityEconomicsGuide'
import PredictiveInsights from './PredictiveInsights'
import APIDocumentation from './APIDocumentation'
import APIStatus from './APIStatus'
import AIInsights from './AIInsights'
import EconomicNetworkVisualization from './EconomicNetworkVisualization'
import InvestmentRecommendations from './InvestmentRecommendations'

export default function RealMarketDashboard() {
  const {
    selectedSymbol,
    marketData,
    sentimentData,
    economicIndicators,
    regimeAnalysis,
    watchlist,
    isLoading,
    error,
    lastUpdated,
    setSelectedSymbol,
    fetchMarketData,
    fetchSentimentData,
    fetchEconomicIndicators,
    addToWatchlist,
    removeFromWatchlist,
    startAutoRefresh,
    stopAutoRefresh
  } = useRealMarketStore()

  const [newSymbol, setNewSymbol] = useState('')

  useEffect(() => {
    // Initial data fetch
    fetchMarketData()
    fetchSentimentData()
    fetchEconomicIndicators()
    
    // Start auto-refresh
    startAutoRefresh()
    
    // Cleanup on unmount
    return () => stopAutoRefresh()
  }, [])

  const handleRefresh = () => {
    fetchMarketData()
    fetchSentimentData()
    fetchEconomicIndicators()
  }

  const handleAddSymbol = () => {
    if (newSymbol.trim()) {
      addToWatchlist(newSymbol.trim())
      setNewSymbol('')
    }
  }

  const formatPrice = (price: number) => `$${price.toFixed(2)}`
  const formatPercent = (value: number) => `${value > 0 ? '+' : ''}${value.toFixed(2)}%`
  const formatLargeNumber = (num: number) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`
    return num.toString()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Live Market Analysis
            </h1>
            <p className="text-gray-600">
              Real-time complexity economics insights for {selectedSymbol}
            </p>
          </div>
          <div className="flex items-center gap-4">
            {lastUpdated && (
              <span className="text-sm text-gray-500">
                Updated: {lastUpdated.toLocaleTimeString()}
              </span>
            )}
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </header>

        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-400 p-4">
            <div className="flex">
              <AlertTriangle className="h-5 w-5 text-red-400 mr-3" />
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}

        {/* API Status */}
        <APIStatus />

        {/* Watchlist */}
        <div className="mb-6 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Watchlist</h2>
          <div className="flex flex-wrap gap-2 mb-4">
            {watchlist.map(symbol => (
              <div
                key={symbol}
                className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  symbol === selectedSymbol
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                <button
                  onClick={() => setSelectedSymbol(symbol)}
                  className="hover:underline"
                >
                  {symbol}
                </button>
                <button
                  onClick={() => removeFromWatchlist(symbol)}
                  className="ml-2 text-xs opacity-70 hover:opacity-100"
                  title={`Remove ${symbol} from watchlist`}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newSymbol}
              onChange={(e) => setNewSymbol(e.target.value.toUpperCase())}
              onKeyPress={(e) => e.key === 'Enter' && handleAddSymbol()}
              placeholder="Add symbol (e.g., AAPL)"
              className="px-3 py-1 border rounded-md text-sm"
            />
            <button
              onClick={handleAddSymbol}
              className="flex items-center gap-1 bg-green-600 text-white px-3 py-1 rounded-md text-sm hover:bg-green-700"
            >
              <Plus className="w-3 h-3" />
              Add
            </button>
          </div>
        </div>

        {/* Main Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Current Price</h3>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">
                {marketData ? formatPrice(marketData.price) : '--'}
              </span>
              {marketData && (
                <span className={`flex items-center text-sm ${
                  marketData.change >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {marketData.change >= 0 ? 
                    <TrendingUp className="w-4 h-4 mr-1" /> : 
                    <TrendingDown className="w-4 h-4 mr-1" />
                  }
                  {formatPercent(marketData.changePercent)}
                </span>
              )}
            </div>
            {marketData && (
              <div className="text-xs text-gray-500 mt-1">
                Vol: {formatLargeNumber(marketData.volume)}
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Market Regime</h3>
            <div className="flex items-center">
              {regimeAnalysis && (
                <span className={`px-2 py-1 rounded-full text-sm font-semibold ${
                  regimeAnalysis.currentRegime === 'accumulation' ? 'bg-green-100 text-green-800' :
                  regimeAnalysis.currentRegime === 'distribution' ? 'bg-red-100 text-red-800' :
                  regimeAnalysis.currentRegime === 'trending' ? 'bg-blue-100 text-blue-800' :
                  regimeAnalysis.currentRegime === 'crisis' ? 'bg-red-200 text-red-900' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {regimeAnalysis.currentRegime.toUpperCase()}
                </span>
              )}
            </div>
            {regimeAnalysis && (
              <div className="text-xs text-gray-500 mt-2">
                Stability: {(regimeAnalysis.stability * 100).toFixed(0)}%
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Sentiment Score</h3>
            <div className="flex items-center">
              <Activity className="w-5 h-5 mr-2 text-blue-600" />
              <span className="text-2xl font-bold">
                {sentimentData ? sentimentData.overall : '--'}
              </span>
              {sentimentData && (
                <span className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${
                  sentimentData.overall > 20 ? 'bg-green-100 text-green-800' :
                  sentimentData.overall < -20 ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {sentimentData.overall > 20 ? 'BULLISH' :
                   sentimentData.overall < -20 ? 'BEARISH' : 'NEUTRAL'}
                </span>
              )}
            </div>
            {sentimentData && (
              <div className="text-xs text-gray-500 mt-2">
                Confidence: {sentimentData.confidence}%
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Risk Level</h3>
            <div className="flex items-center">
              {regimeAnalysis && (
                <span className={`px-2 py-1 rounded-full text-sm font-semibold ${
                  regimeAnalysis.riskLevel === 'low' ? 'bg-green-100 text-green-800' :
                  regimeAnalysis.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                  regimeAnalysis.riskLevel === 'high' ? 'bg-orange-100 text-orange-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {regimeAnalysis.riskLevel.toUpperCase()}
                </span>
              )}
            </div>
            <div className="text-xs text-gray-500 mt-2">
              Complexity: {regimeAnalysis ? regimeAnalysis.complexityScore.toFixed(0) : '--'}/100
            </div>
          </div>
        </div>

        {/* Economic Indicators */}
        {economicIndicators && (
          <div className="mb-6 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Market Environment</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{economicIndicators.vix?.toFixed(1) || '--'}</div>
                <div className="text-sm text-gray-600">VIX (Fear Index)</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{economicIndicators.treasuryYield?.toFixed(2) || '--'}%</div>
                <div className="text-sm text-gray-600">10Y Treasury</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{economicIndicators.dollarIndex?.toFixed(1) || '--'}</div>
                <div className="text-sm text-gray-600">Dollar Index</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">${economicIndicators.oilPrice?.toFixed(0) || '--'}</div>
                <div className="text-sm text-gray-600">Oil (WTI)</div>
              </div>
            </div>
          </div>
        )}

        {/* Trading Signals */}
        {regimeAnalysis && regimeAnalysis.signals.length > 0 && (
          <div className="mb-6 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4">Live Trading Signals</h2>
            <div className="space-y-3">
              {regimeAnalysis.signals.map((signal, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold mr-3 ${
                      signal.type === 'buy' ? 'bg-green-100 text-green-800' :
                      signal.type === 'sell' ? 'bg-red-100 text-red-800' :
                      signal.type === 'warning' ? 'bg-orange-100 text-orange-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {signal.type.toUpperCase()}
                    </span>
                    <span>{signal.reason}</span>
                  </div>
                  <div className="text-sm text-gray-600">
                    {(signal.confidence * 100).toFixed(0)}% confidence
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Price Chart */}
        <PriceChartEnhanced marketData={marketData} height={400} />

        {/* Detailed Sentiment Analysis */}
        <SentimentAnalysis 
          sentiment={sentimentData} 
          symbol={selectedSymbol}
          isLoading={isLoading && !sentimentData}
        />

        {/* Investment Recommendations */}
        <InvestmentRecommendations />

        {/* AI Insights from Polygon.io */}
        <AIInsights />

        {/* Predictive Insights */}
        <PredictiveInsights />

        {/* Economic Network Visualization */}
        <EconomicNetworkVisualization />

        {/* Complexity Economics Guide */}
        <ComplexityEconomicsGuide />

        {/* API Documentation */}
        <APIDocumentation />

        {/* Performance Metrics */}
        {marketData && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Performance Analysis
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-3">Price Action</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Current</span>
                    <span className="font-medium">{formatPrice(marketData.price)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Change</span>
                    <span className={`font-medium ${marketData.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {formatPercent(marketData.changePercent)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Volume</span>
                    <span className="font-medium">{formatLargeNumber(marketData.volume)}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-3">Valuation</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Market Cap</span>
                    <span className="font-medium">
                      {marketData.marketCap ? formatLargeNumber(marketData.marketCap) : 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">P/E Ratio</span>
                    <span className="font-medium">
                      {marketData.peRatio ? marketData.peRatio.toFixed(1) : 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-600 mb-3">Technical</h3>
                <div className="space-y-2">
                  {regimeAnalysis && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Regime</span>
                        <span className="font-medium capitalize">{regimeAnalysis.currentRegime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Stability</span>
                        <span className="font-medium">{(regimeAnalysis.stability * 100).toFixed(0)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Risk</span>
                        <span className={`font-medium capitalize ${
                          regimeAnalysis.riskLevel === 'low' ? 'text-green-600' :
                          regimeAnalysis.riskLevel === 'medium' ? 'text-yellow-600' :
                          regimeAnalysis.riskLevel === 'high' ? 'text-orange-600' :
                          'text-red-600'
                        }`}>
                          {regimeAnalysis.riskLevel}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            
            {marketData.isMockData && (
              <div className="mt-4 p-3 bg-blue-50 border-l-4 border-blue-400">
                <div className="flex items-center">
                  <div className="text-blue-600 mr-2">ℹ️</div>
                  <p className="text-blue-700 text-sm">
                    <strong>Demo Mode:</strong> This dashboard is showing simulated market data. 
                    Connect to real data sources for live trading insights.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Loading State */}
        {isLoading && !marketData && (
          <div className="text-center py-12">
            <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
            <p className="text-gray-600">Loading market data...</p>
          </div>
        )}
      </div>
    </div>
  )
}