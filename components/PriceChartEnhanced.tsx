'use client'

import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { MarketData } from '@/lib/services/marketDataService'

interface PriceChartProps {
  marketData: MarketData | null
  height?: number
}

export default function PriceChartEnhanced({ marketData, height = 300 }: PriceChartProps) {
  if (!marketData || !marketData.historicalPrices.length) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
        <div className="text-center">
          <div className="text-gray-400 mb-2">📈</div>
          <div className="text-gray-600">No price data available</div>
        </div>
      </div>
    )
  }

  // Prepare data for chart
  const chartData = marketData.historicalPrices
    .slice(-30) // Last 30 days
    .map(item => ({
      date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: item.price,
      volume: item.volume || 0,
      high: item.high || item.price,
      low: item.low || item.price
    }))

  const formatPrice = (value: number) => `$${value.toFixed(2)}`
  const formatVolume = (value: number) => {
    if (value >= 1e9) return `${(value / 1e9).toFixed(1)}B`
    if (value >= 1e6) return `${(value / 1e6).toFixed(1)}M`
    if (value >= 1e3) return `${(value / 1e3).toFixed(1)}K`
    return value.toString()
  }

  // Calculate price trend
  const firstPrice = chartData[0]?.price || 0
  const lastPrice = chartData[chartData.length - 1]?.price || 0
  const priceChange = ((lastPrice - firstPrice) / firstPrice) * 100
  const isPositive = priceChange >= 0

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold">{marketData.symbol} Price Chart</h3>
          <div className="flex items-center gap-4 mt-1">
            <span className="text-2xl font-bold">{formatPrice(lastPrice)}</span>
            <span className={`flex items-center text-sm font-medium ${
              isPositive ? 'text-green-600' : 'text-red-600'
            }`}>
              {isPositive ? '↗' : '↘'} {priceChange.toFixed(2)}% (30d)
            </span>
          </div>
        </div>
        {marketData.isMockData && (
          <div className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-semibold">
            DEMO DATA
          </div>
        )}
      </div>

      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={isPositive ? "#10b981" : "#ef4444"} stopOpacity={0.3}/>
              <stop offset="95%" stopColor={isPositive ? "#10b981" : "#ef4444"} stopOpacity={0}/>
            </linearGradient>
          </defs>
          
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          
          <XAxis 
            dataKey="date" 
            stroke="#666"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          
          <YAxis 
            stroke="#666"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={formatPrice}
            domain={['dataMin - 5', 'dataMax + 5']}
          />
          
          <Tooltip 
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              fontSize: '14px'
            }}
            formatter={(value: number, name: string) => [
              name === 'price' ? formatPrice(value) : formatVolume(value),
              name === 'price' ? 'Price' : 'Volume'
            ]}
          />
          
          <Area
            type="monotone"
            dataKey="price"
            stroke={isPositive ? "#10b981" : "#ef4444"}
            strokeWidth={2}
            fill="url(#priceGradient)"
            dot={false}
            activeDot={{ r: 4, fill: isPositive ? "#10b981" : "#ef4444" }}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Additional metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t">
        <div className="text-center">
          <div className="text-xs text-gray-500 mb-1">Market Cap</div>
          <div className="font-semibold">
            {marketData.marketCap ? formatVolume(marketData.marketCap) : 'N/A'}
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-xs text-gray-500 mb-1">Volume (24h)</div>
          <div className="font-semibold">
            {formatVolume(marketData.volume)}
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-xs text-gray-500 mb-1">P/E Ratio</div>
          <div className="font-semibold">
            {marketData.peRatio ? marketData.peRatio.toFixed(1) : 'N/A'}
          </div>
        </div>
        
        <div className="text-center">
          <div className="text-xs text-gray-500 mb-1">30d High/Low</div>
          <div className="font-semibold text-xs">
            {Math.max(...chartData.map(d => d.high)).toFixed(2)} / {Math.min(...chartData.map(d => d.low)).toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  )
}