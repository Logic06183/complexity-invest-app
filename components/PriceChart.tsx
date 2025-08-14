'use client'

import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useInvestmentStore } from '@/lib/store/investmentStore'

export default function PriceChart() {
  const { priceHistory, cobwebResult } = useInvestmentStore()

  const data = priceHistory.map((price, index) => ({
    time: index,
    actual: price,
    expected: cobwebResult?.expectedPrices[index] || null
  }))

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" label={{ value: 'Time Period', position: 'insideBottom', offset: -5 }} />
        <YAxis label={{ value: 'Price ($)', angle: -90, position: 'insideLeft' }} />
        <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="actual" 
          stroke="#2563eb" 
          strokeWidth={2}
          dot={false}
          name="Actual Price"
        />
        {cobwebResult && (
          <Line 
            type="monotone" 
            dataKey="expected" 
            stroke="#dc2626" 
            strokeWidth={1}
            strokeDasharray="5 5"
            dot={false}
            name="Expected Price"
          />
        )}
      </LineChart>
    </ResponsiveContainer>
  )
}