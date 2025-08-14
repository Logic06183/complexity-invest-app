'use client'

import React, { useState } from 'react'
import { SentimentBreakdown } from '@/lib/services/sentimentAnalysisService'
import { TrendingUp, TrendingDown, Minus, Info, ChevronDown, ChevronUp, Clock, Target, BarChart3 } from 'lucide-react'

interface SentimentAnalysisProps {
  sentiment: SentimentBreakdown | null
  symbol: string
  isLoading?: boolean
}

export default function SentimentAnalysis({ sentiment, symbol, isLoading }: SentimentAnalysisProps) {
  const [showDetails, setShowDetails] = useState(false)
  const [showMethodology, setShowMethodology] = useState(false)

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="h-8 bg-gray-200 rounded w-1/2 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
      </div>
    )
  }

  if (!sentiment) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4">Sentiment Analysis</h3>
        <div className="text-gray-500 text-center py-4">
          No sentiment data available
        </div>
      </div>
    )
  }

  const getSentimentColor = (score: number) => {
    if (score >= 20) return 'text-green-600 bg-green-100'
    if (score >= 5) return 'text-green-500 bg-green-50'
    if (score <= -20) return 'text-red-600 bg-red-100'
    if (score <= -5) return 'text-red-500 bg-red-50'
    return 'text-gray-600 bg-gray-100'
  }

  const getSentimentLabel = (score: number) => {
    if (score >= 20) return 'Very Bullish'
    if (score >= 5) return 'Bullish'
    if (score <= -20) return 'Very Bearish'
    if (score <= -5) return 'Bearish'
    return 'Neutral'
  }

  const getTrendIcon = () => {
    switch (sentiment.trendDirection) {
      case 'improving': return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'declining': return <TrendingDown className="w-4 h-4 text-red-500" />
      default: return <Minus className="w-4 h-4 text-gray-500" />
    }
  }

  const formatTimestamp = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center">
          <BarChart3 className="w-5 h-5 mr-2" />
          Sentiment Analysis - {symbol}
        </h3>
        <div className="flex items-center text-xs text-gray-500">
          <Clock className="w-3 h-3 mr-1" />
          {formatTimestamp(sentiment.lastUpdated)}
        </div>
      </div>

      {/* Main Sentiment Score */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-600">Overall Sentiment</span>
          <div className="flex items-center">
            {getTrendIcon()}
            <span className="ml-1 text-xs text-gray-500 capitalize">{sentiment.trendDirection}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className={`px-4 py-2 rounded-lg font-bold text-xl ${getSentimentColor(sentiment.overall)}`}>
            {sentiment.overall > 0 ? '+' : ''}{sentiment.overall}
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className={`font-semibold ${getSentimentColor(sentiment.overall).split(' ')[0]}`}>
                {getSentimentLabel(sentiment.overall)}
              </span>
              <span className="text-gray-500">
                {sentiment.confidence}% confidence
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full ${
                  sentiment.overall >= 0 ? 'bg-green-500' : 'bg-red-500'
                }`}
                style={{ width: `${Math.min(Math.abs(sentiment.overall), 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Explanation */}
      <div className="mb-4 p-4 bg-blue-50 rounded-lg">
        <div className="flex items-start">
          <Info className="w-4 h-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
          <p className="text-sm text-blue-800">{sentiment.explanation}</p>
        </div>
      </div>

      {/* Sentiment Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-sm text-gray-600 mb-1">Stock-Specific</div>
          <div className={`font-bold text-lg ${getSentimentColor(sentiment.stockSpecific).split(' ')[0]}`}>
            {sentiment.stockSpecific > 0 ? '+' : ''}{sentiment.stockSpecific}
          </div>
          <div className="text-xs text-gray-500 mt-1">Company factors</div>
        </div>
        
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-sm text-gray-600 mb-1">Market-Wide</div>
          <div className={`font-bold text-lg ${getSentimentColor(sentiment.marketWide).split(' ')[0]}`}>
            {sentiment.marketWide > 0 ? '+' : ''}{sentiment.marketWide}
          </div>
          <div className="text-xs text-gray-500 mt-1">General market</div>
        </div>
        
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-sm text-gray-600 mb-1">Economic</div>
          <div className={`font-bold text-lg ${getSentimentColor(sentiment.economicSentiment).split(' ')[0]}`}>
            {sentiment.economicSentiment > 0 ? '+' : ''}{sentiment.economicSentiment}
          </div>
          <div className="text-xs text-gray-500 mt-1">Macro factors</div>
        </div>
      </div>

      {/* Toggle Details */}
      <button
        onClick={() => setShowDetails(!showDetails)}
        className="w-full flex items-center justify-center text-sm text-blue-600 hover:text-blue-800 py-2 border-t border-gray-200"
      >
        {showDetails ? 'Hide Details' : 'Show Details'}
        {showDetails ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
      </button>

      {/* Detailed Information */}
      {showDetails && (
        <div className="mt-4 space-y-4">
          {/* Data Sources */}
          <div>
            <h4 className="font-semibold text-sm mb-3 flex items-center">
              <Target className="w-4 h-4 mr-2" />
              Data Sources & Weights
            </h4>
            <div className="space-y-2">
              {sentiment.sources.map((source, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                  <div className="flex-1">
                    <div className="font-medium text-sm">{source.name}</div>
                    <div className="text-xs text-gray-600">{source.description}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Updated: {formatTimestamp(source.lastUpdated)}
                    </div>
                  </div>
                  <div className="text-right ml-4">
                    <div className="font-bold text-sm">{Math.round(source.weight * 100)}%</div>
                    <div className="text-xs text-gray-500">
                      {Math.round(source.reliability * 100)}% reliable
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Keywords */}
          <div>
            <h4 className="font-semibold text-sm mb-3">Trending Keywords</h4>
            <div className="space-y-2">
              {sentiment.keywords.positive.length > 0 && (
                <div>
                  <span className="text-xs font-medium text-green-700 mb-1 block">Positive:</span>
                  <div className="flex flex-wrap gap-1">
                    {sentiment.keywords.positive.map((keyword, idx) => (
                      <span key={idx} className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {sentiment.keywords.negative.length > 0 && (
                <div>
                  <span className="text-xs font-medium text-red-700 mb-1 block">Negative:</span>
                  <div className="flex flex-wrap gap-1">
                    {sentiment.keywords.negative.map((keyword, idx) => (
                      <span key={idx} className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              {sentiment.keywords.neutral.length > 0 && (
                <div>
                  <span className="text-xs font-medium text-gray-700 mb-1 block">Neutral:</span>
                  <div className="flex flex-wrap gap-1">
                    {sentiment.keywords.neutral.map((keyword, idx) => (
                      <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Methodology */}
          <button
            onClick={() => setShowMethodology(!showMethodology)}
            className="w-full flex items-center justify-center text-sm text-gray-600 hover:text-gray-800 py-2 border-t border-gray-200"
          >
            {showMethodology ? 'Hide Methodology' : 'Show Methodology'}
            {showMethodology ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
          </button>

          {showMethodology && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-sm mb-2">Analysis Methodology</h4>
              <p className="text-xs text-gray-600 leading-relaxed">{sentiment.methodology}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}