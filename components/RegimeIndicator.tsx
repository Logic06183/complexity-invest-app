'use client'

import React from 'react'

interface RegimeIndicatorProps {
  regime: 'accumulation' | 'distribution' | 'trending' | 'ranging' | 'crisis'
}

export default function RegimeIndicator({ regime }: RegimeIndicatorProps) {
  const regimeConfig = {
    accumulation: {
      color: 'bg-green-500',
      label: 'Accumulation',
      description: 'Building positions'
    },
    distribution: {
      color: 'bg-orange-500',
      label: 'Distribution',
      description: 'Reducing exposure'
    },
    trending: {
      color: 'bg-blue-500',
      label: 'Trending',
      description: 'Strong directional move'
    },
    ranging: {
      color: 'bg-gray-500',
      label: 'Ranging',
      description: 'Sideways movement'
    },
    crisis: {
      color: 'bg-red-500',
      label: 'Crisis',
      description: 'High risk environment'
    }
  }

  const config = regimeConfig[regime]

  return (
    <div className="flex items-center">
      <div className={`w-3 h-3 rounded-full ${config.color} mr-2 animate-pulse`} />
      <div>
        <div className="font-semibold text-sm">{config.label}</div>
        <div className="text-xs text-gray-500">{config.description}</div>
      </div>
    </div>
  )
}