'use client'

import React, { useEffect } from 'react'
import { useInvestmentStore } from '@/lib/store/investmentStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Alert, AlertDescription } from '@/components/ui/Alert'
import { Button } from '@/components/ui/Button'
import { TrendingUp, TrendingDown, AlertTriangle, Activity, Network, BarChart3 } from 'lucide-react'
import PriceChart from './PriceChart'
import CobwebAnalysis from './CobwebAnalysis'
import NetworkVisualization from './NetworkVisualization'
import RegimeIndicator from './RegimeIndicator'

export default function Dashboard() {
  const {
    priceHistory,
    currentPrice,
    regimeAnalysis,
    systemicRisk,
    generateSampleData,
    analyzeMarketRegime,
    initializeNetwork,
    assessSystemicRisk,
    runCobwebSimulation
  } = useInvestmentStore()

  useEffect(() => {
    // Initialize with sample data
    generateSampleData()
    initializeNetwork()
  }, [])

  useEffect(() => {
    if (priceHistory.length > 0) {
      analyzeMarketRegime()
      assessSystemicRisk()
      runCobwebSimulation()
    }
  }, [priceHistory])

  const formatPrice = (price: number) => `$${price.toFixed(2)}`
  const formatPercent = (value: number) => `${(value * 100).toFixed(2)}%`

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Complexity Economics Investment Insights
          </h1>
          <p className="text-gray-600">
            Advanced market analysis using complexity economics principles
          </p>
        </header>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Current Price</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{formatPrice(currentPrice)}</span>
                {priceHistory.length > 1 && (
                  <span className={`flex items-center text-sm ${
                    currentPrice > priceHistory[priceHistory.length - 2] ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {currentPrice > priceHistory[priceHistory.length - 2] ? 
                      <TrendingUp className="w-4 h-4 mr-1" /> : 
                      <TrendingDown className="w-4 h-4 mr-1" />
                    }
                    {formatPercent(Math.abs((currentPrice - priceHistory[priceHistory.length - 2]) / priceHistory[priceHistory.length - 2]))}
                  </span>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Market Regime</CardTitle>
            </CardHeader>
            <CardContent>
              {regimeAnalysis && <RegimeIndicator regime={regimeAnalysis.currentRegime} />}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Complexity Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <Activity className="w-5 h-5 mr-2 text-blue-600" />
                <span className="text-2xl font-bold">
                  {regimeAnalysis ? regimeAnalysis.complexityScore.toFixed(0) : '--'}
                </span>
                <span className="text-sm text-gray-500 ml-1">/100</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Systemic Risk</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                {systemicRisk && systemicRisk.overallRisk > 0.5 && (
                  <AlertTriangle className="w-5 h-5 mr-2 text-orange-600" />
                )}
                <span className="text-2xl font-bold">
                  {systemicRisk ? formatPercent(systemicRisk.overallRisk) : '--'}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Trading Signals */}
        {regimeAnalysis && regimeAnalysis.signals.length > 0 && (
          <div className="mb-6">
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Active Signals:</strong>
                {regimeAnalysis.signals.map((signal, idx) => (
                  <div key={idx} className="mt-2">
                    <span className={`inline-block px-2 py-1 rounded text-xs font-semibold mr-2 ${
                      signal.type === 'buy' ? 'bg-green-100 text-green-800' :
                      signal.type === 'sell' ? 'bg-red-100 text-red-800' :
                      signal.type === 'warning' ? 'bg-orange-100 text-orange-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {signal.type.toUpperCase()}
                    </span>
                    {signal.reason} (Confidence: {formatPercent(signal.confidence)})
                  </div>
                ))}
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Main Analysis Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Price Dynamics
              </CardTitle>
              <CardDescription>Historical price movement and predictions</CardDescription>
            </CardHeader>
            <CardContent>
              <PriceChart />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="w-5 h-5 mr-2" />
                Cobweb Analysis
              </CardTitle>
              <CardDescription>Price formation and expectation dynamics</CardDescription>
            </CardHeader>
            <CardContent>
              <CobwebAnalysis />
            </CardContent>
          </Card>
        </div>

        {/* Network Effects */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Network className="w-5 h-5 mr-2" />
              Network Effects & Contagion Risk
            </CardTitle>
            <CardDescription>Systemic risk analysis and market interconnections</CardDescription>
          </CardHeader>
          <CardContent>
            <NetworkVisualization />
            {systemicRisk && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold mb-2">Risk Recommendations:</h4>
                <ul className="space-y-1">
                  {systemicRisk.recommendations.map((rec: string, idx: number) => (
                    <li key={idx} className="text-sm text-gray-700 flex items-start">
                      <span className="mr-2">•</span>
                      {rec}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Control Panel */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Analysis Controls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-4">
              <Button onClick={generateSampleData}>
                Generate New Data
              </Button>
              <Button onClick={analyzeMarketRegime} variant="outline">
                Re-analyze Regime
              </Button>
              <Button onClick={assessSystemicRisk} variant="outline">
                Update Risk Assessment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}