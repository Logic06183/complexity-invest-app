'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { EconomicNetworkAnalyzer, NetworkNode, NetworkEdge, NetworkMetrics } from '@/lib/models/networkAnalysis'
import { useRealMarketStore } from '@/lib/store/realMarketStore'
import { Network, TrendingUp, TrendingDown, AlertTriangle, Info, Eye, EyeOff } from 'lucide-react'

export default function EconomicNetworkVisualization() {
  const { selectedSymbol, marketData } = useRealMarketStore()
  const [networkAnalyzer] = useState(() => new EconomicNetworkAnalyzer())
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)
  const [selectedNode, setSelectedNode] = useState<string | null>(null)
  const [showEdges, setShowEdges] = useState(true)
  const [filterType, setFilterType] = useState<'all' | 'market' | 'sector' | 'stock'>('all')
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const nodes = useMemo(() => networkAnalyzer.getNodes(), [networkAnalyzer])
  const edges = useMemo(() => networkAnalyzer.getEdges(), [networkAnalyzer])
  const metrics = useMemo(() => networkAnalyzer.getNetworkMetrics(), [networkAnalyzer])

  const filteredNodes = useMemo(() => {
    if (filterType === 'all') return nodes
    return nodes.filter(node => node.type === filterType)
  }, [nodes, filterType])

  const filteredEdges = useMemo(() => {
    if (!showEdges) return []
    const nodeIds = new Set(filteredNodes.map(n => n.id))
    return edges.filter(edge => nodeIds.has(edge.from) && nodeIds.has(edge.to))
  }, [edges, filteredNodes, showEdges])

  const getNodeById = (id: string) => nodes.find(n => n.id === id)

  const getNodeOpacity = (node: NetworkNode) => {
    if (!hoveredNode && !selectedNode) return 1
    if (selectedNode === node.id) return 1
    if (hoveredNode === node.id) return 1
    
    // Show connected nodes when hovering/selecting
    const connectedNodeIds = new Set<string>()
    if (selectedNode || hoveredNode) {
      const targetId = selectedNode || hoveredNode
      edges.forEach(edge => {
        if (edge.from === targetId) connectedNodeIds.add(edge.to)
        if (edge.to === targetId) connectedNodeIds.add(edge.from)
      })
    }
    
    if (connectedNodeIds.has(node.id)) return 0.8
    return 0.3
  }

  const getEdgeOpacity = (edge: NetworkEdge) => {
    if (!hoveredNode && !selectedNode) return 0.4
    const targetId = selectedNode || hoveredNode
    if (edge.from === targetId || edge.to === targetId) return 0.8
    return 0.1
  }

  const getSystemicRiskColor = (score: number) => {
    if (score >= 80) return 'text-red-600 bg-red-100'
    if (score >= 60) return 'text-orange-600 bg-orange-100'
    if (score >= 40) return 'text-yellow-600 bg-yellow-100'
    return 'text-green-600 bg-green-100'
  }

  const getNodeStroke = (node: NetworkNode) => {
    if (selectedSymbol === node.id) return '#3b82f6' // Blue for selected
    if (metrics.criticalNodes.includes(node.id)) return '#ef4444' // Red for critical
    return '#6b7280' // Gray default
  }

  const getNodeStrokeWidth = (node: NetworkNode) => {
    if (selectedSymbol === node.id) return 3
    if (metrics.criticalNodes.includes(node.id)) return 2
    return 1
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <Network className="w-6 h-6 mr-3 text-indigo-600" />
          <div>
            <h2 className="text-xl font-bold text-gray-900">Economic Network Analysis</h2>
            <p className="text-gray-600 text-sm">
              Complexity-based interconnection mapping of financial markets
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowEdges(!showEdges)}
            className={`flex items-center px-3 py-1 rounded-full text-xs font-medium ${
              showEdges ? 'bg-indigo-100 text-indigo-800' : 'bg-gray-100 text-gray-600'
            }`}
          >
            {showEdges ? <Eye className="w-3 h-3 mr-1" /> : <EyeOff className="w-3 h-3 mr-1" />}
            Connections
          </button>
          
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="text-xs border border-gray-300 rounded px-2 py-1"
          >
            <option value="all">All Nodes</option>
            <option value="market">Markets</option>
            <option value="sector">Sectors</option>
            <option value="stock">Stocks</option>
          </select>
        </div>
      </div>

      {/* Network Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-bold text-indigo-600">{metrics.totalNodes}</div>
          <div className="text-xs text-gray-600">Network Nodes</div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{metrics.totalEdges}</div>
          <div className="text-xs text-gray-600">Connections</div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">{(metrics.networkDensity * 100).toFixed(0)}%</div>
          <div className="text-xs text-gray-600">Network Density</div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className={`text-2xl font-bold ${getSystemicRiskColor(metrics.systemicRisk).split(' ')[0]}`}>
            {metrics.systemicRisk.toFixed(0)}
          </div>
          <div className="text-xs text-gray-600">Systemic Risk</div>
        </div>
      </div>

      {/* Network Visualization */}
      <div className="border border-gray-200 rounded-lg mb-4 overflow-hidden">
        {!isMounted ? (
          <div className="w-full h-96 flex items-center justify-center bg-gray-50">
            <div className="text-gray-500">Loading network visualization...</div>
          </div>
        ) : (
          <svg viewBox="0 0 800 600" className="w-full h-96">
            {/* Edges */}
            {filteredEdges.map((edge, index) => {
              const fromNode = getNodeById(edge.from)
              const toNode = getNodeById(edge.to)
              if (!fromNode || !toNode) return null

              return (
                <line
                  key={`${edge.from}-${edge.to}`}
                  x1={fromNode.position.x}
                  y1={fromNode.position.y}
                  x2={toNode.position.x}
                  y2={toNode.position.y}
                  stroke={edge.strength === 'strong' ? '#4f46e5' : '#9ca3af'}
                  strokeWidth={edge.strength === 'strong' ? 2 : 1}
                  opacity={getEdgeOpacity(edge)}
                  strokeDasharray={edge.type === 'correlation' ? 'none' : '5,5'}
                />
              )
            })}

            {/* Nodes */}
            {filteredNodes.map((node) => (
              <g key={node.id}>
                <circle
                  cx={node.position.x}
                  cy={node.position.y}
                  r={node.size}
                  fill={node.color}
                  stroke={getNodeStroke(node)}
                  strokeWidth={getNodeStrokeWidth(node)}
                  opacity={getNodeOpacity(node)}
                  className="cursor-pointer hover:stroke-width-2"
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
                />
                
                {/* Node labels */}
                <text
                  x={node.position.x}
                  y={node.position.y + node.size + 15}
                  textAnchor="middle"
                  className="text-xs fill-gray-700 pointer-events-none"
                  opacity={getNodeOpacity(node)}
                >
                  {node.symbol}
                </text>
                
                {/* Complexity indicator */}
                {node.complexity > 80 && (
                  <circle
                    cx={node.position.x + node.size - 5}
                    cy={node.position.y - node.size + 5}
                    r="3"
                    fill="#ef4444"
                    className="pointer-events-none"
                  />
                )}
              </g>
            ))}
          </svg>
        )}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="p-3 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-sm mb-2">Node Types</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center">
              <div className="w-4 h-4 bg-gray-800 rounded-full mr-2"></div>
              <span>Markets (SPY, QQQ)</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-blue-500 rounded-full mr-2"></div>
              <span>Sectors (XLK, XLF)</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 bg-blue-300 rounded-full mr-2"></div>
              <span>Individual Stocks</span>
            </div>
          </div>
        </div>

        <div className="p-3 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-sm mb-2">Connection Strength</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center">
              <div className="w-8 h-0.5 bg-indigo-600 mr-2"></div>
              <span>Strong (&gt;0.8)</span>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-0.5 bg-gray-400 mr-2"></div>
              <span>Moderate/Weak</span>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-0.5 bg-gray-400 mr-2" style={{strokeDasharray: '2,2'}}></div>
              <span>Non-correlation</span>
            </div>
          </div>
        </div>

        <div className="p-3 bg-gray-50 rounded-lg">
          <h4 className="font-medium text-sm mb-2">Risk Indicators</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span>High Complexity (&gt;80)</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 border-2 border-red-500 rounded-full mr-2"></div>
              <span>Critical Node</span>
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 border-2 border-blue-500 rounded-full mr-2"></div>
              <span>Selected Asset</span>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Node Details */}
      {selectedNode && (
        <div className="p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
          {(() => {
            const node = getNodeById(selectedNode)
            if (!node) return null
            
            const connections = edges.filter(e => e.from === selectedNode || e.to === selectedNode)
            
            return (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-blue-900">{node.name} ({node.symbol})</h4>
                  <button
                    onClick={() => setSelectedNode(null)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    ×
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                  <div>
                    <span className="text-blue-700 font-medium">Type:</span>
                    <div className="capitalize">{node.type}</div>
                  </div>
                  <div>
                    <span className="text-blue-700 font-medium">Systemic Importance:</span>
                    <div>{node.systemicImportance}/100</div>
                  </div>
                  <div>
                    <span className="text-blue-700 font-medium">Complexity:</span>
                    <div className={node.complexity > 80 ? 'text-red-600 font-bold' : ''}>
                      {node.complexity}/100
                    </div>
                  </div>
                  <div>
                    <span className="text-blue-700 font-medium">Connections:</span>
                    <div>{connections.length}</div>
                  </div>
                </div>
                
                {metrics.criticalNodes.includes(selectedNode) && (
                  <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded">
                    <div className="flex items-center text-red-800 text-xs">
                      <AlertTriangle className="w-3 h-3 mr-1" />
                      <span className="font-medium">Critical Node:</span>
                    </div>
                    <div className="text-red-700 text-xs mt-1">
                      Failure of this node could trigger systemic risk cascades throughout the network.
                    </div>
                  </div>
                )}
              </div>
            )
          })()}
        </div>
      )}

      {/* Network Analysis Insights */}
      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center mb-2">
          <Info className="w-4 h-4 text-gray-600 mr-2" />
          <h4 className="font-medium text-gray-900 text-sm">Network Analysis Insights</h4>
        </div>
        <div className="text-xs text-gray-600 leading-relaxed">
          <p className="mb-2">
            <strong>Systemic Risk Level:</strong> {metrics.systemicRisk.toFixed(0)}/100 - 
            {metrics.systemicRisk > 70 ? ' High risk of contagion effects' :
             metrics.systemicRisk > 40 ? ' Moderate systemic vulnerabilities' :
             ' Relatively stable network structure'}
          </p>
          <p className="mb-2">
            <strong>Critical Nodes:</strong> {metrics.criticalNodes.join(', ')} - 
            These assets have the highest potential to trigger cascading effects.
          </p>
          <p>
            <strong>Network Density:</strong> {(metrics.networkDensity * 100).toFixed(1)}% - 
            {metrics.networkDensity > 0.3 ? ' Highly interconnected (higher contagion risk)' :
             ' Moderately connected (balanced risk/isolation)'}
          </p>
        </div>
      </div>
    </div>
  )
}