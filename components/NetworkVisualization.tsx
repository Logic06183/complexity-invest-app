'use client'

import React, { useState } from 'react'
import { useInvestmentStore } from '@/lib/store/investmentStore'
import { Button } from './ui/Button'

export default function NetworkVisualization() {
  const { networkModel, networkShockResult, simulateNetworkShock } = useInvestmentStore()
  const [selectedNode, setSelectedNode] = useState<string>('node_0')
  const [shockMagnitude, setShockMagnitude] = useState(0.5)

  if (!networkModel) {
    return <div className="text-center text-gray-500">Initializing network...</div>
  }

  const vizData = networkModel.getNetworkVisualizationData()
  const affectedNodes = new Set(networkShockResult?.affectedNodes || [])

  const handleSimulateShock = () => {
    simulateNetworkShock(selectedNode, shockMagnitude)
  }

  return (
    <div className="space-y-4">
      <div className="relative h-64 bg-gray-50 rounded-lg overflow-hidden">
        <svg width="100%" height="100%" viewBox="-150 -150 300 300">
          {/* Draw edges */}
          {vizData.edges.map((edge, idx) => {
            const source = vizData.nodes.find(n => n.id === edge.source)
            const target = vizData.nodes.find(n => n.id === edge.target)
            if (!source || !target) return null
            
            return (
              <line
                key={idx}
                x1={source.x}
                y1={source.y}
                x2={target.x}
                y2={target.y}
                stroke="#e5e7eb"
                strokeWidth="1"
              />
            )
          })}
          
          {/* Draw nodes */}
          {vizData.nodes.map(node => {
            const isAffected = affectedNodes.has(node.id)
            const isSelected = node.id === selectedNode
            const radius = 4 + node.importance * 8
            
            return (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={radius}
                  fill={isAffected ? '#ef4444' : isSelected ? '#3b82f6' : '#6b7280'}
                  stroke={isSelected ? '#1d4ed8' : '#ffffff'}
                  strokeWidth={isSelected ? 2 : 1}
                  className="cursor-pointer transition-all"
                  onClick={() => setSelectedNode(node.id)}
                />
                {node.importance > 0.7 && (
                  <text
                    x={node.x}
                    y={node.y - radius - 5}
                    textAnchor="middle"
                    fontSize="8"
                    fill="#374151"
                  >
                    {node.id.split('_')[1]}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <label className="text-xs text-gray-600">Shock Magnitude: {shockMagnitude.toFixed(2)}</label>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.1"
              value={shockMagnitude}
              onChange={(e) => setShockMagnitude(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <Button onClick={handleSimulateShock} variant="outline">
            Simulate Shock
          </Button>
        </div>

        {networkShockResult && (
          <div className="p-3 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-sm mb-2">Shock Impact Analysis</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-gray-600">Affected Nodes:</span>
                <span className="ml-2 font-semibold">{networkShockResult.affectedNodes.length}</span>
              </div>
              <div>
                <span className="text-gray-600">Total Impact:</span>
                <span className="ml-2 font-semibold">{networkShockResult.totalImpact.toFixed(3)}</span>
              </div>
              <div>
                <span className="text-gray-600">Cascade Depth:</span>
                <span className="ml-2 font-semibold">{networkShockResult.cascadeDepth}</span>
              </div>
              <div>
                <span className="text-gray-600">Contagion Rate:</span>
                <span className="ml-2 font-semibold">
                  {((networkShockResult.affectedNodes.length / vizData.nodes.length) * 100).toFixed(1)}%
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}