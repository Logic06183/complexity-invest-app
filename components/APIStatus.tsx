'use client'

import React, { useState, useEffect } from 'react'
import { CheckCircle, AlertCircle, Clock } from 'lucide-react'

interface APIStatusData {
  success: boolean
  api?: string
  status?: string
  result?: {
    articlesFound: number
    totalArticles: number
    sentimentScore: number
    topHeadlines: string[]
    sources: string[]
  }
}

export default function APIStatus() {
  const [apiStatus, setApiStatus] = useState<APIStatusData | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    // Test API status on component mount
    testAPIStatus()
  }, [])

  const testAPIStatus = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/test-news')
      const data = await response.json()
      setApiStatus(data)
    } catch (error) {
      console.error('Failed to test API status:', error)
      setApiStatus({ success: false })
    } finally {
      setIsLoading(false)
    }
  }

  if (isLoading) {
    return (
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-center">
          <Clock className="w-5 h-5 text-blue-600 mr-3 animate-spin" />
          <span className="text-blue-800 text-sm">Testing real-time API integrations...</span>
        </div>
      </div>
    )
  }

  if (!apiStatus) return null

  if (!apiStatus.success) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <div className="flex items-center mb-2">
          <AlertCircle className="w-5 h-5 text-yellow-600 mr-3" />
          <span className="text-yellow-800 font-medium text-sm">Demo Mode Active</span>
        </div>
        <p className="text-yellow-700 text-xs">
          Using simulated data. Add API keys to activate real-time news sentiment analysis.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
      <div className="flex items-center mb-2">
        <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
        <span className="text-green-800 font-medium text-sm">
          {apiStatus.api} Integration Active
        </span>
      </div>
      
      {apiStatus.result && (
        <div className="text-green-700 text-xs space-y-1">
          <div>✓ {apiStatus.result.articlesFound} relevant articles analyzed</div>
          <div>✓ Current sentiment: {apiStatus.result.sentimentScore > 0 ? '+' : ''}{apiStatus.result.sentimentScore}/100</div>
          {apiStatus.result.topHeadlines.length > 0 && (
            <div className="mt-2">
              <div className="font-medium mb-1">Recent Headlines:</div>
              {apiStatus.result.topHeadlines.slice(0, 2).map((headline, idx) => (
                <div key={idx} className="text-xs opacity-75">• {headline.substring(0, 80)}...</div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}