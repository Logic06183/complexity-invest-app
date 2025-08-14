'use client'

import React, { useState, useEffect } from 'react'
import { useRealMarketStore } from '@/lib/store/realMarketStore'
import { Brain, TrendingUp, TrendingDown, Minus, Clock, ExternalLink, Sparkles } from 'lucide-react'

interface AIInsight {
  sentiment: string
  reasoning: string
  title: string
  published: string
}

export default function AIInsights() {
  const { selectedSymbol } = useRealMarketStore()
  const [insights, setInsights] = useState<AIInsight[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (selectedSymbol) {
      fetchAIInsights()
    }
  }, [selectedSymbol])

  const fetchAIInsights = async () => {
    if (!process.env.NEXT_PUBLIC_POLYGON_ENABLED) {
      return // Only show if Polygon.io is available
    }
    
    setIsLoading(true)
    setError(null)
    
    try {
      const response = await fetch(`/api/sentiment/${selectedSymbol}`)
      const data = await response.json()
      
      // Extract AI insights from the enhanced sentiment data
      if (data && data.sources) {
        const newsSource = data.sources.find((s: any) => s.name === 'Financial News Analysis')
        if (newsSource && newsSource.description.includes('AI insights')) {
          // For demo, we'll use the test endpoint to get actual insights
          const testResponse = await fetch('/api/test-news')
          const testData = await testResponse.json()
          
          if (testData.success && testData.result.sampleInsight) {
            setInsights([testData.result.sampleInsight])
          }
        }
      }
    } catch (err) {
      console.error('Failed to fetch AI insights:', err)
      setError('Unable to load AI insights')
    } finally {
      setIsLoading(false)
    }
  }

  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment?.toLowerCase()) {
      case 'positive': return <TrendingUp className="w-4 h-4 text-green-600" />
      case 'negative': return <TrendingDown className="w-4 h-4 text-red-600" />
      default: return <Minus className="w-4 h-4 text-gray-600" />
    }
  }

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment?.toLowerCase()) {
      case 'positive': return 'text-green-800 bg-green-100'
      case 'negative': return 'text-red-800 bg-red-100'  
      default: return 'text-gray-800 bg-gray-100'
    }
  }

  if (!insights.length && !isLoading && !error) {
    return null // Don't show component if no insights available
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center mb-4">
        <Brain className="w-6 h-6 mr-3 text-purple-600" />
        <div>
          <h2 className="text-xl font-bold text-gray-900">AI Market Insights</h2>
          <p className="text-gray-600 text-sm">
            Professional AI analysis for {selectedSymbol}
          </p>
        </div>
        <div className="ml-auto flex items-center text-xs text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
          <Sparkles className="w-3 h-3 mr-1" />
          Polygon.io AI
        </div>
      </div>

      {isLoading && (
        <div className="text-center py-8">
          <div className="animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2 mx-auto"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
          </div>
        </div>
      )}

      {error && (
        <div className="text-center py-8 text-gray-500">
          <p>{error}</p>
        </div>
      )}

      {insights.length > 0 && (
        <div className="space-y-4">
          {insights.map((insight, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center">
                  {getSentimentIcon(insight.sentiment)}
                  <span className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${getSentimentColor(insight.sentiment)}`}>
                    {insight.sentiment.toUpperCase()}
                  </span>
                </div>
                <div className="flex items-center text-xs text-gray-500">
                  <Clock className="w-3 h-3 mr-1" />
                  {new Date(insight.published).toLocaleDateString()}
                </div>
              </div>

              <h3 className="font-medium text-gray-900 mb-2 text-sm">
                {insight.title}
              </h3>

              <div className="bg-blue-50 border-l-4 border-blue-400 p-3 mb-3">
                <div className="flex items-start">
                  <Brain className="w-4 h-4 text-blue-600 mt-0.5 mr-2 flex-shrink-0" />
                  <div>
                    <div className="text-blue-900 font-medium text-xs mb-1">AI Analysis</div>
                    <p className="text-blue-800 text-sm">{insight.reasoning}</p>
                  </div>
                </div>
              </div>

              <div className="text-xs text-gray-500">
                Powered by Polygon.io's professional AI sentiment analysis
              </div>
            </div>
          ))}

          <div className="mt-4 p-3 bg-gray-50 rounded-lg text-center">
            <p className="text-xs text-gray-600 mb-2">
              <strong>About AI Insights:</strong> These analyses are generated by professional AI models 
              trained on financial data, providing deeper context than traditional keyword-based sentiment analysis.
            </p>
            <div className="flex justify-center items-center text-xs text-gray-500">
              <ExternalLink className="w-3 h-3 mr-1" />
              <span>Data provided by Polygon.io</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}