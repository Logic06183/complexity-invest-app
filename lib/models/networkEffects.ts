export interface NetworkNode {
  id: string
  value: number
  connections: string[]
  influence: number
}

export interface NetworkState {
  nodes: Map<string, NetworkNode>
  contagionRisk: number
  systemicImportance: Map<string, number>
  cascadeThreshold: number
}

export class NetworkEffectsModel {
  private network: NetworkState

  constructor(nodeCount: number = 20) {
    this.network = this.initializeNetwork(nodeCount)
  }

  private initializeNetwork(nodeCount: number): NetworkState {
    const nodes = new Map<string, NetworkNode>()
    const systemicImportance = new Map<string, number>()

    // Create nodes
    for (let i = 0; i < nodeCount; i++) {
      const id = `node_${i}`
      nodes.set(id, {
        id,
        value: Math.random(),
        connections: [],
        influence: Math.random()
      })
    }

    // Create connections (preferential attachment)
    const nodeIds = Array.from(nodes.keys())
    for (const nodeId of nodeIds) {
      const node = nodes.get(nodeId)!
      const numConnections = Math.floor(Math.random() * 5) + 1
      
      for (let i = 0; i < numConnections; i++) {
        const targetId = nodeIds[Math.floor(Math.random() * nodeIds.length)]
        if (targetId !== nodeId && !node.connections.includes(targetId)) {
          node.connections.push(targetId)
        }
      }
    }

    // Calculate systemic importance
    for (const [id, node] of nodes) {
      const degree = node.connections.length
      const influence = node.influence
      const centrality = this.calculateCentrality(id, nodes)
      systemicImportance.set(id, (degree * 0.3 + influence * 0.3 + centrality * 0.4))
    }

    return {
      nodes,
      contagionRisk: 0,
      systemicImportance,
      cascadeThreshold: 0.3
    }
  }

  private calculateCentrality(nodeId: string, nodes: Map<string, NetworkNode>): number {
    // Simple degree centrality normalized
    const node = nodes.get(nodeId)!
    return node.connections.length / (nodes.size - 1)
  }

  simulateShock(shockNodeId: string, shockMagnitude: number): {
    affectedNodes: string[]
    totalImpact: number
    cascadeDepth: number
    contagionPath: string[][]
  } {
    const affected = new Set<string>()
    const queue: { id: string; impact: number; depth: number }[] = []
    const contagionPath: string[][] = []
    
    // Initialize shock
    queue.push({ id: shockNodeId, impact: shockMagnitude, depth: 0 })
    affected.add(shockNodeId)
    
    let totalImpact = 0
    let maxDepth = 0
    
    while (queue.length > 0) {
      const { id, impact, depth } = queue.shift()!
      const node = this.network.nodes.get(id)!
      
      totalImpact += impact
      maxDepth = Math.max(maxDepth, depth)
      
      if (!contagionPath[depth]) {
        contagionPath[depth] = []
      }
      contagionPath[depth].push(id)
      
      // Propagate to connected nodes
      for (const connectedId of node.connections) {
        if (!affected.has(connectedId)) {
          const connectedNode = this.network.nodes.get(connectedId)!
          const propagatedImpact = impact * connectedNode.influence * 0.7
          
          if (propagatedImpact > this.network.cascadeThreshold) {
            affected.add(connectedId)
            queue.push({
              id: connectedId,
              impact: propagatedImpact,
              depth: depth + 1
            })
          }
        }
      }
    }
    
    // Update contagion risk
    this.network.contagionRisk = affected.size / this.network.nodes.size
    
    return {
      affectedNodes: Array.from(affected),
      totalImpact,
      cascadeDepth: maxDepth,
      contagionPath
    }
  }

  assessSystemicRisk(): {
    overallRisk: number
    vulnerableNodes: string[]
    riskConcentration: number
    recommendations: string[]
  } {
    const importanceValues = Array.from(this.network.systemicImportance.values())
    const maxImportance = Math.max(...importanceValues)
    const avgImportance = importanceValues.reduce((a, b) => a + b, 0) / importanceValues.length
    
    // Find vulnerable nodes (high systemic importance)
    const vulnerableNodes: string[] = []
    for (const [id, importance] of this.network.systemicImportance) {
      if (importance > avgImportance * 1.5) {
        vulnerableNodes.push(id)
      }
    }
    
    // Calculate risk concentration (Herfindahl index)
    const sumSquares = importanceValues.reduce((sum, val) => sum + Math.pow(val, 2), 0)
    const riskConcentration = sumSquares / Math.pow(importanceValues.reduce((a, b) => a + b, 0), 2)
    
    // Overall risk assessment
    const overallRisk = (
      this.network.contagionRisk * 0.4 +
      riskConcentration * 0.3 +
      (vulnerableNodes.length / this.network.nodes.size) * 0.3
    )
    
    // Generate recommendations
    const recommendations: string[] = []
    if (overallRisk > 0.7) {
      recommendations.push('Critical: Reduce position sizes immediately')
      recommendations.push('Increase cash reserves to buffer against contagion')
    } else if (overallRisk > 0.5) {
      recommendations.push('Warning: Diversify away from highly connected assets')
      recommendations.push('Monitor systemically important nodes closely')
    } else if (overallRisk > 0.3) {
      recommendations.push('Caution: Consider hedging strategies')
      recommendations.push('Review correlation matrix regularly')
    } else {
      recommendations.push('Normal: Maintain balanced portfolio')
      recommendations.push('Continue regular risk monitoring')
    }
    
    return {
      overallRisk,
      vulnerableNodes,
      riskConcentration,
      recommendations
    }
  }

  getNetworkVisualizationData(): {
    nodes: { id: string; value: number; importance: number; x: number; y: number }[]
    edges: { source: string; target: string }[]
  } {
    const nodes: any[] = []
    const edges: any[] = []
    
    // Position nodes in a circle for simple visualization
    const angleStep = (2 * Math.PI) / this.network.nodes.size
    let angle = 0
    
    for (const [id, node] of this.network.nodes) {
      nodes.push({
        id,
        value: node.value,
        importance: this.network.systemicImportance.get(id) || 0,
        x: Math.cos(angle) * 100,
        y: Math.sin(angle) * 100
      })
      
      for (const targetId of node.connections) {
        edges.push({ source: id, target: targetId })
      }
      
      angle += angleStep
    }
    
    return { nodes, edges }
  }
}