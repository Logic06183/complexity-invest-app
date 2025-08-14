'use client'

import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { useInvestmentStore } from '@/lib/store/investmentStore'

export default function CobwebAnalysis() {
  const { cobwebResult, cobwebParams, updateCobwebParams, runCobwebSimulation } = useInvestmentStore()

  if (!cobwebResult) {
    return <div className="text-center text-gray-500">Running simulation...</div>
  }

  const forecastErrorData = cobwebResult.forecastErrors.map((error, index) => ({
    time: index,
    error: error,
    absError: Math.abs(error)
  }))

  const handleParamChange = (param: string, value: number) => {
    updateCobwebParams({ [param]: value })
    setTimeout(runCobwebSimulation, 100)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm">
          <span className="font-semibold">Market Regime:</span>
          <span className={`ml-2 px-2 py-1 rounded text-xs font-semibold ${
            cobwebResult.regime === 'stable' ? 'bg-green-100 text-green-800' :
            cobwebResult.regime === 'cyclical' ? 'bg-blue-100 text-blue-800' :
            'bg-red-100 text-red-800'
          }`}>
            {cobwebResult.regime.toUpperCase()}
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={forecastErrorData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip formatter={(value: number) => value.toFixed(4)} />
          <Area 
            type="monotone" 
            dataKey="error" 
            stroke="#8b5cf6" 
            fill="#8b5cf6"
            fillOpacity={0.3}
            name="Forecast Error"
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="space-y-3 p-3 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-sm">Model Parameters</h4>
        
        <div className="space-y-2">
          <div>
            <label className="text-xs text-gray-600">Learning Rate (w): {cobwebParams.w.toFixed(2)}</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={cobwebParams.w}
              onChange={(e) => handleParamChange('w', parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          
          <div>
            <label className="text-xs text-gray-600">Supply Steepness (γ): {cobwebParams.gamma.toFixed(1)}</label>
            <input
              type="range"
              min="0.5"
              max="10"
              step="0.5"
              value={cobwebParams.gamma}
              onChange={(e) => handleParamChange('gamma', parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="text-xs text-gray-600">Demand Slope (b): {cobwebParams.b.toFixed(2)}</label>
            <input
              type="range"
              min="0.1"
              max="5"
              step="0.1"
              value={cobwebParams.b}
              onChange={(e) => handleParamChange('b', parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  )
}