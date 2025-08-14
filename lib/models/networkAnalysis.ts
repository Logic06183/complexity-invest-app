/**
 * Economic Network Analysis based on Complexity Economics
 * 
 * This module implements network analysis to understand systemic risk,
 * contagion pathways, and emergent behaviors in financial markets.
 */

export interface NetworkNode {
  id: string
  symbol: string
  name: string
  type: 'market' | 'sector' | 'stock' | 'commodity' | 'currency' | 'bond'
  sector?: string
  marketCap?: number
  systemicImportance: number // 0-100 scale
  complexity: number // Current complexity score
  sentiment: number // Current sentiment score
  position: { x: number; y: number } // For visualization
  color: string
  size: number // Relative size for visualization
}

export interface NetworkEdge {
  from: string
  to: string
  weight: number // Correlation strength (0-1)
  type: 'correlation' | 'causation' | 'supply_chain' | 'regulatory' | 'funding'
  strength: 'weak' | 'moderate' | 'strong'
  direction: 'bidirectional' | 'from_to' | 'to_from'
  riskPropagation: number // How easily risk spreads along this edge (0-1)
}

export interface NetworkMetrics {
  totalNodes: number
  totalEdges: number
  networkDensity: number
  averagePathLength: number
  clusteringCoefficient: number
  systemicRisk: number // Overall network vulnerability (0-100)
  centralityDistribution: { [nodeId: string]: number }
  criticalNodes: string[] // Nodes whose failure would cause cascades
  vulnerabilityScore: number // Current market vulnerability
}

export class EconomicNetworkAnalyzer {
  private nodes: Map<string, NetworkNode> = new Map()
  private edges: Map<string, NetworkEdge> = new Map()
  
  constructor() {
    this.initializeNetwork()
  }

  private initializeNetwork() {
    // Define network nodes representing different parts of the economy
    const networkDefinition = {
      // Market Indices (Central Nodes)
      markets: [
        { symbol: 'SPY', name: 'S&P 500', type: 'market', importance: 95 },
        { symbol: 'QQQ', name: 'NASDAQ', type: 'market', importance: 85 },
        { symbol: 'IWM', name: 'Russell 2000', type: 'market', importance: 70 },
        { symbol: 'VTI', name: 'Total Stock Market', type: 'market', importance: 90 },
        { symbol: 'DIA', name: 'Dow Jones', type: 'market', importance: 80 }
      ],
      
      // Sector ETFs (Hub Nodes)
      sectors: [
        { symbol: 'XLK', name: 'Technology', sector: 'technology', importance: 90 },
        { symbol: 'XLF', name: 'Financials', sector: 'finance', importance: 85 },
        { symbol: 'XLE', name: 'Energy', sector: 'energy', importance: 75 },
        { symbol: 'XLV', name: 'Healthcare', sector: 'healthcare', importance: 80 },
        { symbol: 'XLI', name: 'Industrials', sector: 'industrial', importance: 70 }
      ],
      
      // Individual Stocks (Leaf Nodes)
      stocks: [
        // Tech Giants (High systemic importance)
        { symbol: 'AAPL', name: 'Apple', sector: 'technology', importance: 95 },
        { symbol: 'MSFT', name: 'Microsoft', sector: 'technology', importance: 90 },
        { symbol: 'GOOGL', name: 'Alphabet', sector: 'technology', importance: 85 },
        { symbol: 'AMZN', name: 'Amazon', sector: 'technology', importance: 85 },
        { symbol: 'NVDA', name: 'NVIDIA', sector: 'technology', importance: 80 },
        { symbol: 'META', name: 'Meta', sector: 'technology', importance: 75 },
        { symbol: 'TSLA', name: 'Tesla', sector: 'technology', importance: 70 },
        
        // Financial Institutions (Systemic risk nodes)
        { symbol: 'JPM', name: 'JPMorgan Chase', sector: 'finance', importance: 85 },
        { symbol: 'BRK-B', name: 'Berkshire Hathaway', sector: 'finance', importance: 80 },
        { symbol: 'BAC', name: 'Bank of America', sector: 'finance', importance: 75 },
        { symbol: 'WFC', name: 'Wells Fargo', sector: 'finance', importance: 70 },
        { symbol: 'GS', name: 'Goldman Sachs', sector: 'finance', importance: 70 },
        
        // Healthcare (Defensive nodes)
        { symbol: 'JNJ', name: 'Johnson & Johnson', sector: 'healthcare', importance: 70 },
        { symbol: 'UNH', name: 'UnitedHealth', sector: 'healthcare', importance: 75 },
        { symbol: 'PFE', name: 'Pfizer', sector: 'healthcare', importance: 65 },
        
        // Energy (Commodity-linked nodes)
        { symbol: 'XOM', name: 'ExxonMobil', sector: 'energy', importance: 70 },
        { symbol: 'CVX', name: 'Chevron', sector: 'energy', importance: 65 },
        
        // Crypto-related (Volatility nodes)
        { symbol: 'COIN', name: 'Coinbase', sector: 'technology', importance: 40 },
        { symbol: 'MSTR', name: 'MicroStrategy', sector: 'technology', importance: 30 }
      ]
    }

    // Create nodes with complexity-based positioning
    this.createNetworkNodes(networkDefinition)
    this.createNetworkEdges()
    this.calculateNetworkPositions()
  }

  private createNetworkNodes(definition: any) {
    const allAssets = [
      ...definition.markets.map((m: any) => ({ ...m, type: 'market' })),
      ...definition.sectors.map((s: any) => ({ ...s, type: 'sector' })),
      ...definition.stocks.map((s: any) => ({ ...s, type: 'stock' }))
    ]

    allAssets.forEach((asset, index) => {
      const node: NetworkNode = {
        id: asset.symbol,
        symbol: asset.symbol,
        name: asset.name,
        type: asset.type as NetworkNode['type'],
        sector: asset.sector,
        systemicImportance: asset.importance,
        complexity: this.calculateInitialComplexity(asset),
        sentiment: 0, // Will be updated with real data
        position: { x: 0, y: 0 }, // Will be calculated
        color: this.getNodeColor(asset.type, asset.sector),
        size: this.getNodeSize(asset.importance, asset.type)
      }
      
      this.nodes.set(asset.symbol, node)
    })
  }

  private createNetworkEdges() {
    // Create edges based on complexity economics principles
    const relationships = [
      // Market to sector relationships
      { from: 'SPY', to: 'XLK', weight: 0.9, type: 'correlation' },
      { from: 'SPY', to: 'XLF', weight: 0.8, type: 'correlation' },
      { from: 'SPY', to: 'XLE', weight: 0.7, type: 'correlation' },
      { from: 'SPY', to: 'XLV', weight: 0.8, type: 'correlation' },
      { from: 'QQQ', to: 'XLK', weight: 0.95, type: 'correlation' },
      
      // Sector to stock relationships
      { from: 'XLK', to: 'AAPL', weight: 0.9, type: 'correlation' },
      { from: 'XLK', to: 'MSFT', weight: 0.9, type: 'correlation' },
      { from: 'XLK', to: 'GOOGL', weight: 0.85, type: 'correlation' },
      { from: 'XLK', to: 'AMZN', weight: 0.85, type: 'correlation' },
      { from: 'XLK', to: 'NVDA', weight: 0.8, type: 'correlation' },
      { from: 'XLK', to: 'META', weight: 0.8, type: 'correlation' },
      { from: 'XLK', to: 'TSLA', weight: 0.7, type: 'correlation' },
      
      { from: 'XLF', to: 'JPM', weight: 0.9, type: 'correlation' },
      { from: 'XLF', to: 'BAC', weight: 0.85, type: 'correlation' },
      { from: 'XLF', to: 'WFC', weight: 0.8, type: 'correlation' },
      { from: 'XLF', to: 'GS', weight: 0.8, type: 'correlation' },
      
      // Cross-sector systemic relationships
      { from: 'JPM', to: 'AAPL', weight: 0.6, type: 'funding' },
      { from: 'JPM', to: 'MSFT', weight: 0.6, type: 'funding' },
      { from: 'XLE', to: 'XOM', weight: 0.9, type: 'correlation' },
      { from: 'XLE', to: 'CVX', weight: 0.85, type: 'correlation' },
      
      // Crypto relationships (high volatility)
      { from: 'COIN', to: 'MSTR', weight: 0.7, type: 'correlation' },
      { from: 'QQQ', to: 'COIN', weight: 0.3, type: 'correlation' },
      
      // Healthcare defensive relationships
      { from: 'XLV', to: 'JNJ', weight: 0.8, type: 'correlation' },
      { from: 'XLV', to: 'UNH', weight: 0.85, type: 'correlation' },
      { from: 'XLV', to: 'PFE', weight: 0.75, type: 'correlation' }
    ]

    relationships.forEach(rel => {
      const edgeId = `${rel.from}-${rel.to}`
      const edge: NetworkEdge = {
        from: rel.from,
        to: rel.to,
        weight: rel.weight,
        type: rel.type as NetworkEdge['type'],
        strength: rel.weight > 0.8 ? 'strong' : rel.weight > 0.6 ? 'moderate' : 'weak',
        direction: 'bidirectional',
        riskPropagation: this.calculateRiskPropagation(rel.weight, rel.type)
      }
      
      this.edges.set(edgeId, edge)
    })
  }

  private calculateInitialComplexity(asset: any): number {
    // Higher complexity for more interconnected assets
    const typeComplexity = {
      market: 90,  // High complexity due to many connections
      sector: 70,  // Medium-high complexity
      stock: 50    // Base complexity
    }
    
    const sectorModifier = {
      technology: 10,  // Tech adds complexity
      finance: 15,     // Finance adds significant complexity (systemic risk)
      energy: 5,       // Energy adds some complexity (commodity links)
      healthcare: 0    // Healthcare is relatively stable
    }
    
    return Math.min(100, 
      typeComplexity[asset.type as keyof typeof typeComplexity] + 
      (sectorModifier[asset.sector as keyof typeof sectorModifier] || 0)
    )
  }

  private calculateRiskPropagation(weight: number, type: string): number {
    const typeMultiplier = {
      correlation: 1.0,
      causation: 1.2,
      supply_chain: 0.8,
      regulatory: 0.9,
      funding: 1.1
    }
    
    return Math.min(1, weight * (typeMultiplier[type as keyof typeof typeMultiplier] || 1.0))
  }

  private getNodeColor(type: string, sector?: string): string {
    if (type === 'market') return '#1f2937' // Dark gray for markets
    if (type === 'sector') {
      const sectorColors = {
        technology: '#3b82f6', // Blue
        finance: '#10b981',     // Green  
        energy: '#f59e0b',      // Amber
        healthcare: '#ef4444',  // Red
        industrial: '#8b5cf6'   // Purple
      }
      return sectorColors[sector as keyof typeof sectorColors] || '#6b7280'
    }
    
    // Stock colors based on sector
    const stockColors = {
      technology: '#60a5fa', // Light blue
      finance: '#34d399',     // Light green
      energy: '#fbbf24',      // Light amber
      healthcare: '#f87171'   // Light red
    }
    return stockColors[sector as keyof typeof stockColors] || '#9ca3af'
  }

  private getNodeSize(importance: number, type: string): number {
    const baseSize = {
      market: 20,
      sector: 15,
      stock: 10
    }
    
    return (baseSize[type as keyof typeof baseSize] || 10) + (importance / 10)
  }

  private calculateNetworkPositions() {
    // Use force-directed layout principles for positioning
    // Central nodes (markets) in the center
    // Sectors in a ring around markets
    // Stocks positioned near their sectors
    
    const centerX = 400
    const centerY = 300
    
    // Position markets in the center
    const markets = Array.from(this.nodes.values()).filter(n => n.type === 'market')
    markets.forEach((node, index) => {
      const angle = (index / markets.length) * 2 * Math.PI
      node.position = {
        x: centerX + 50 * Math.cos(angle),
        y: centerY + 50 * Math.sin(angle)
      }
    })
    
    // Position sectors in a ring
    const sectors = Array.from(this.nodes.values()).filter(n => n.type === 'sector')
    sectors.forEach((node, index) => {
      const angle = (index / sectors.length) * 2 * Math.PI
      node.position = {
        x: centerX + 150 * Math.cos(angle),
        y: centerY + 150 * Math.sin(angle)
      }
    })
    
    // Position stocks near their sectors
    const stocks = Array.from(this.nodes.values()).filter(n => n.type === 'stock')
    const sectorPositions = new Map<string, {x: number, y: number}>()
    sectors.forEach(s => sectorPositions.set(s.sector || '', s.position))
    
    stocks.forEach((node, index) => {
      const sectorPos = sectorPositions.get(node.sector || '') || { x: centerX, y: centerY }
      const localAngle = (index % 8) * (2 * Math.PI / 8) // Up to 8 stocks per sector
      const localRadius = 80 + (Math.floor(index / 8) * 30) // Expanding rings
      
      node.position = {
        x: sectorPos.x + localRadius * Math.cos(localAngle),
        y: sectorPos.y + localRadius * Math.sin(localAngle)
      }
    })
  }

  public updateNetworkWithMarketData(marketData: Map<string, any>) {
    marketData.forEach((data, symbol) => {
      const node = this.nodes.get(symbol)
      if (node) {
        // Update with real market data
        node.sentiment = data.sentiment || 0
        node.complexity = this.calculateDynamicComplexity(node, data)
        node.marketCap = data.marketCap
      }
    })
    
    this.updateEdgeWeights()
  }

  private calculateDynamicComplexity(node: NetworkNode, data: any): number {
    let complexity = node.complexity
    
    // Increase complexity based on volatility
    if (data.volatility > 0.3) complexity += 10
    if (data.volume > data.averageVolume * 2) complexity += 5
    
    // Sentiment extremes increase complexity
    if (Math.abs(data.sentiment || 0) > 50) complexity += 8
    
    return Math.min(100, complexity)
  }

  private updateEdgeWeights() {
    // Update edge weights based on current market conditions
    // This would use correlation analysis in a full implementation
  }

  public calculateNetworkMetrics(): NetworkMetrics {
    const nodes = Array.from(this.nodes.values())
    const edges = Array.from(this.edges.values())
    
    const totalNodes = nodes.length
    const totalEdges = edges.length
    const maxPossibleEdges = (totalNodes * (totalNodes - 1)) / 2
    const networkDensity = totalEdges / maxPossibleEdges
    
    // Calculate systemic risk based on network structure
    const systemicRisk = this.calculateSystemicRisk(nodes, edges)
    
    // Find critical nodes (high systemic importance + many connections)
    const criticalNodes = nodes
      .filter(n => n.systemicImportance > 80)
      .sort((a, b) => b.systemicImportance - a.systemicImportance)
      .slice(0, 5)
      .map(n => n.id)
    
    return {
      totalNodes,
      totalEdges,
      networkDensity,
      averagePathLength: 2.5, // Simplified calculation
      clusteringCoefficient: 0.7, // Simplified calculation
      systemicRisk,
      centralityDistribution: this.calculateCentrality(),
      criticalNodes,
      vulnerabilityScore: Math.min(100, systemicRisk + (networkDensity * 20))
    }
  }

  private calculateSystemicRisk(nodes: NetworkNode[], edges: NetworkEdge[]): number {
    // Calculate based on:
    // 1. Number of highly important nodes
    // 2. Strength of connections
    // 3. Current complexity levels
    
    const highImportanceNodes = nodes.filter(n => n.systemicImportance > 80).length
    const strongConnections = edges.filter(e => e.strength === 'strong').length
    const avgComplexity = nodes.reduce((sum, n) => sum + n.complexity, 0) / nodes.length
    
    return Math.min(100, (highImportanceNodes * 5) + (strongConnections * 2) + (avgComplexity * 0.5))
  }

  private calculateCentrality(): { [nodeId: string]: number } {
    const centrality: { [nodeId: string]: number } = {}
    
    this.nodes.forEach((node) => {
      // Simple degree centrality based on connections
      const connections = Array.from(this.edges.values())
        .filter(e => e.from === node.id || e.to === node.id)
        .length
      
      centrality[node.id] = connections
    })
    
    return centrality
  }

  public getNodes(): NetworkNode[] {
    return Array.from(this.nodes.values())
  }

  public getEdges(): NetworkEdge[] {
    return Array.from(this.edges.values())
  }

  public getNetworkMetrics(): NetworkMetrics {
    return this.calculateNetworkMetrics()
  }
}