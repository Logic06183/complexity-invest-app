'use client'

import React, { useMemo } from 'react'
import { useRealMarketStore } from '@/lib/store/realMarketStore'
import { TrendingUp, TrendingDown, Shield, AlertTriangle, Target, DollarSign, BarChart3, Network } from 'lucide-react'

interface InvestmentRecommendation {
  symbol: string
  action: 'BUY' | 'SELL' | 'HOLD' | 'WATCH'
  priority: 'HIGH' | 'MEDIUM' | 'LOW'
  confidence: number
  reasoning: string
  complexityAnalysis: string
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'EXTREME'
  timeHorizon: 'SHORT' | 'MEDIUM' | 'LONG'
  allocation: number // suggested portfolio percentage
}

export default function InvestmentRecommendations() {
  const { 
    selectedSymbol, 
    marketData, 
    sentimentData, 
    regimeAnalysis, 
    economicIndicators,
    watchlist 
  } = useRealMarketStore()

  const recommendations = useMemo(() => {
    if (!marketData || !regimeAnalysis || !sentimentData) return []

    const recs: InvestmentRecommendation[] = []

    // Current market regime analysis
    const isHighVolatility = economicIndicators?.vix && economicIndicators.vix > 25
    const isBullish = sentimentData.overall > 20
    const isBearish = sentimentData.overall < -20
    const isNeutral = Math.abs(sentimentData.overall) <= 20

    // Complexity-based market assessment
    const complexityScore = regimeAnalysis.complexityScore
    const isHighComplexity = complexityScore > 70
    const systemicRisk = regimeAnalysis.riskLevel

    // Generate recommendations based on complexity economics principles

    // 1. Market Index Recommendations
    if (regimeAnalysis.currentRegime === 'accumulation' && !isHighVolatility) {
      recs.push({
        symbol: 'SPY',
        action: 'BUY',
        priority: 'HIGH',
        confidence: 85,
        reasoning: 'Accumulation phase detected with low systemic volatility. Historical complexity patterns suggest strong upward potential.',
        complexityAnalysis: 'Low network complexity and stable regime indicate favorable emergence conditions for broad market gains.',
        riskLevel: 'MEDIUM',
        timeHorizon: 'MEDIUM',
        allocation: 35
      })
    }

    // 2. Technology Sector Analysis
    if (sentimentData.overall > 30 && regimeAnalysis.stability > 0.6) {
      recs.push({
        symbol: 'AAPL',
        action: 'BUY',
        priority: 'HIGH',
        confidence: 78,
        reasoning: 'Strong sentiment combined with regime stability. Apple\'s network centrality provides defensive characteristics.',
        complexityAnalysis: 'High systemic importance node with strong network effects. Low probability of cascade failures.',
        riskLevel: 'MEDIUM',
        timeHorizon: 'LONG',
        allocation: 15
      })

      recs.push({
        symbol: 'MSFT',
        action: 'BUY',
        priority: 'HIGH',
        confidence: 82,
        reasoning: 'Enterprise resilience and cloud infrastructure provide complexity-based competitive advantages.',
        complexityAnalysis: 'Critical network node with diversified connections. Benefits from increasing system complexity.',
        riskLevel: 'LOW',
        timeHorizon: 'LONG',
        allocation: 12
      })
    }

    // 3. Financial Sector Complexity Analysis
    if (systemicRisk === 'high' || isHighComplexity) {
      recs.push({
        symbol: 'JPM',
        action: 'HOLD',
        priority: 'MEDIUM',
        confidence: 65,
        reasoning: 'High systemic importance but elevated complexity risk. Monitor for cascade effects.',
        complexityAnalysis: 'Central financial node with high contagion potential. Current complexity levels suggest caution.',
        riskLevel: 'HIGH',
        timeHorizon: 'SHORT',
        allocation: 5
      })
    } else {
      recs.push({
        symbol: 'JPM',
        action: 'BUY',
        priority: 'MEDIUM',
        confidence: 72,
        reasoning: 'Financial stability with manageable complexity. Benefits from network position.',
        complexityAnalysis: 'Key financial hub with moderate complexity risk. Strong systemic position.',
        riskLevel: 'MEDIUM',
        timeHorizon: 'MEDIUM',
        allocation: 8
      })
    }

    // 4. Defensive Healthcare Positions
    if (isHighVolatility || regimeAnalysis.currentRegime === 'crisis') {
      recs.push({
        symbol: 'JNJ',
        action: 'BUY',
        priority: 'HIGH',
        confidence: 88,
        reasoning: 'Defensive characteristics with low network correlation. Complexity-resistant business model.',
        complexityAnalysis: 'Isolated network node with minimal systemic risk. Low complexity exposure.',
        riskLevel: 'LOW',
        timeHorizon: 'LONG',
        allocation: 10
      })
    }

    // 5. Energy Sector Complexity Hedge
    if (economicIndicators?.dollarIndex && economicIndicators.dollarIndex < 100) {
      recs.push({
        symbol: 'XOM',
        action: 'BUY',
        priority: 'MEDIUM',
        confidence: 68,
        reasoning: 'Weak dollar benefits energy commodities. Complexity hedge against financial system.',
        complexityAnalysis: 'Real asset exposure with low financial system correlation. Natural complexity hedge.',
        riskLevel: 'MEDIUM',
        timeHorizon: 'MEDIUM',
        allocation: 8
      })
    }

    // 6. High-Risk High-Reward Complexity Play
    if (isBullish && regimeAnalysis.stability > 0.7) {
      recs.push({
        symbol: 'NVDA',
        action: 'BUY',
        priority: 'MEDIUM',
        confidence: 75,
        reasoning: 'AI infrastructure benefits from increasing system complexity. Network effects amplify returns.',
        complexityAnalysis: 'Benefits directly from complexity increases. Central to emerging technological networks.',
        riskLevel: 'HIGH',
        timeHorizon: 'LONG',
        allocation: 5
      })
    }

    // 7. Crisis/Volatility Hedge
    if (isHighVolatility || systemicRisk === 'extreme') {
      recs.push({
        symbol: 'VTI',
        action: 'SELL',
        priority: 'HIGH',
        confidence: 80,
        reasoning: 'High volatility and systemic risk suggest reducing broad market exposure.',
        complexityAnalysis: 'Extreme complexity conditions increase cascade risk. Reduce network exposure.',
        riskLevel: 'EXTREME',
        timeHorizon: 'SHORT',
        allocation: 0
      })
    }

    // 8. Crypto-Adjacent Risk Warning
    if (isHighComplexity) {
      recs.push({
        symbol: 'COIN',
        action: 'SELL',
        priority: 'HIGH',
        confidence: 85,
        reasoning: 'High complexity environments amplify cryptocurrency volatility and correlation risks.',
        complexityAnalysis: 'Highly volatile network edge. Extreme sensitivity to complexity changes and contagion.',
        riskLevel: 'EXTREME',
        timeHorizon: 'SHORT',
        allocation: 0
      })
    }

    return recs.sort((a, b) => {
      const priorityScore = { HIGH: 3, MEDIUM: 2, LOW: 1 }
      return priorityScore[b.priority] - priorityScore[a.priority]
    })
  }, [marketData, regimeAnalysis, sentimentData, economicIndicators])

  const getActionColor = (action: string) => {
    switch (action) {
      case 'BUY': return 'text-green-700 bg-green-100'
      case 'SELL': return 'text-red-700 bg-red-100'  
      case 'HOLD': return 'text-yellow-700 bg-yellow-100'
      case 'WATCH': return 'text-blue-700 bg-blue-100'
      default: return 'text-gray-700 bg-gray-100'
    }
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'LOW': return 'text-green-600'
      case 'MEDIUM': return 'text-yellow-600'
      case 'HIGH': return 'text-orange-600'
      case 'EXTREME': return 'text-red-600'
      default: return 'text-gray-600'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'HIGH': return <AlertTriangle className="w-4 h-4 text-red-500" />
      case 'MEDIUM': return <Target className="w-4 h-4 text-yellow-500" />
      case 'LOW': return <BarChart3 className="w-4 h-4 text-blue-500" />
      default: return null
    }
  }

  if (!recommendations.length) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <div className="flex items-center mb-4">
          <DollarSign className="w-6 h-6 mr-3 text-green-600" />
          <h2 className="text-xl font-bold text-gray-900">Investment Recommendations</h2>
        </div>
        <div className="text-center py-8 text-gray-500">
          <Network className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>Loading complexity-based investment analysis...</p>
          <p className="text-sm mt-2">Gathering market data to generate recommendations</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <DollarSign className="w-6 h-6 mr-3 text-green-600" />
          <div>
            <h2 className="text-xl font-bold text-gray-900">Investment Recommendations</h2>
            <p className="text-gray-600 text-sm">
              Complexity economics-based analysis for {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      {/* Market Context */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="font-semibold text-sm text-gray-700 mb-2">Current Market Context</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-gray-500">Regime:</span>
            <div className="font-medium capitalize">{regimeAnalysis?.currentRegime}</div>
          </div>
          <div>
            <span className="text-gray-500">Complexity:</span>
            <div className="font-medium">{regimeAnalysis?.complexityScore.toFixed(0)}/100</div>
          </div>
          <div>
            <span className="text-gray-500">Sentiment:</span>
            <div className="font-medium">{sentimentData?.overall}</div>
          </div>
          <div>
            <span className="text-gray-500">VIX:</span>
            <div className="font-medium">{economicIndicators?.vix?.toFixed(1) || 'N/A'}</div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="space-y-4">
        {recommendations.map((rec, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center">
                {getPriorityIcon(rec.priority)}
                <div className="ml-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg">{rec.symbol}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getActionColor(rec.action)}`}>
                      {rec.action}
                    </span>
                    <span className="text-xs text-gray-500">
                      {rec.confidence}% confidence
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-600">
                    <span>Priority: <strong>{rec.priority}</strong></span>
                    <span className={getRiskColor(rec.riskLevel)}>
                      Risk: <strong>{rec.riskLevel}</strong>
                    </span>
                    <span>Horizon: <strong>{rec.timeHorizon}</strong></span>
                    {rec.allocation > 0 && (
                      <span className="text-green-600">
                        Allocation: <strong>{rec.allocation}%</strong>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2 text-sm">
              <div>
                <span className="font-medium text-gray-700">Reasoning:</span>
                <p className="text-gray-600 mt-1">{rec.reasoning}</p>
              </div>
              
              <div>
                <span className="font-medium text-gray-700">Complexity Analysis:</span>
                <p className="text-gray-600 mt-1">{rec.complexityAnalysis}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Portfolio Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <h3 className="font-semibold text-sm text-gray-700 mb-3">Suggested Portfolio Allocation</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
          {recommendations
            .filter(r => r.allocation > 0)
            .map((rec, index) => (
              <div key={index} className="flex justify-between">
                <span>{rec.symbol}:</span>
                <span className="font-medium">{rec.allocation}%</span>
              </div>
            ))}
          <div className="flex justify-between font-medium pt-2 border-t">
            <span>Cash/Other:</span>
            <span>{Math.max(0, 100 - recommendations.reduce((sum, r) => sum + r.allocation, 0))}%</span>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="mt-4 p-3 bg-yellow-50 border-l-4 border-yellow-400 text-xs text-gray-700">
        <p className="font-medium">⚠️ Investment Disclaimer</p>
        <p className="mt-1">
          These recommendations are based on complexity economics analysis and are for educational purposes only. 
          Past performance does not guarantee future results. Always consult with a qualified financial advisor 
          before making investment decisions. Consider your risk tolerance, investment objectives, and financial situation.
        </p>
      </div>
    </div>
  )
}