export interface MarketMetrics {
  volatility: number
  trend: number
  momentum: number
  networkStress: number
  adaptationSpeed: number
}

export interface RegimeAnalysis {
  currentRegime: 'accumulation' | 'distribution' | 'trending' | 'ranging' | 'crisis'
  stability: number // 0-1 scale
  complexityScore: number // 0-100
  riskLevel: 'low' | 'medium' | 'high' | 'extreme'
  signals: Signal[]
}

export interface Signal {
  type: 'buy' | 'sell' | 'hold' | 'warning'
  strength: number // 0-1
  reason: string
  confidence: number // 0-1
}

export class MarketRegimeAnalyzer {
  private priceHistory: number[]
  private windowSize: number

  constructor(priceHistory: number[], windowSize: number = 20) {
    this.priceHistory = priceHistory
    this.windowSize = windowSize
  }

  analyzeRegime(): RegimeAnalysis {
    const metrics = this.calculateMetrics()
    const regime = this.classifyRegime(metrics)
    const stability = this.assessStability(metrics)
    const complexityScore = this.calculateComplexityScore(metrics)
    const riskLevel = this.assessRisk(metrics, complexityScore)
    const signals = this.generateSignals(regime, metrics, stability)

    return {
      currentRegime: regime,
      stability,
      complexityScore,
      riskLevel,
      signals
    }
  }

  private calculateMetrics(): MarketMetrics {
    const returns = this.calculateReturns()
    const volatility = this.calculateVolatility(returns)
    const trend = this.calculateTrend()
    const momentum = this.calculateMomentum()
    const networkStress = this.estimateNetworkStress(volatility, returns)
    const adaptationSpeed = this.estimateAdaptationSpeed(returns)

    return {
      volatility,
      trend,
      momentum,
      networkStress,
      adaptationSpeed
    }
  }

  private calculateReturns(): number[] {
    const returns: number[] = []
    for (let i = 1; i < this.priceHistory.length; i++) {
      returns.push((this.priceHistory[i] - this.priceHistory[i - 1]) / this.priceHistory[i - 1])
    }
    return returns
  }

  private calculateVolatility(returns: number[]): number {
    const mean = returns.reduce((a, b) => a + b, 0) / returns.length
    const squaredDiffs = returns.map(r => Math.pow(r - mean, 2))
    return Math.sqrt(squaredDiffs.reduce((a, b) => a + b, 0) / returns.length)
  }

  private calculateTrend(): number {
    const recentPrices = this.priceHistory.slice(-this.windowSize)
    if (recentPrices.length < 2) return 0

    const firstPrice = recentPrices[0]
    const lastPrice = recentPrices[recentPrices.length - 1]
    return (lastPrice - firstPrice) / firstPrice
  }

  private calculateMomentum(): number {
    const shortWindow = Math.floor(this.windowSize / 2)
    const longWindow = this.windowSize

    const shortMA = this.movingAverage(shortWindow)
    const longMA = this.movingAverage(longWindow)

    if (longMA === 0) return 0
    return (shortMA - longMA) / longMA
  }

  private movingAverage(window: number): number {
    const prices = this.priceHistory.slice(-window)
    if (prices.length === 0) return 0
    return prices.reduce((a, b) => a + b, 0) / prices.length
  }

  private estimateNetworkStress(volatility: number, returns: number[]): number {
    const extremeReturns = returns.filter(r => Math.abs(r) > 2 * volatility).length
    const stressRatio = extremeReturns / returns.length
    
    const correlation = this.calculateAutoCorrelation(returns)
    
    return Math.min(stressRatio * 2 + Math.abs(correlation), 1)
  }

  private calculateAutoCorrelation(returns: number[], lag: number = 1): number {
    if (returns.length < lag + 1) return 0

    const mean = returns.reduce((a, b) => a + b, 0) / returns.length
    let numerator = 0
    let denominator = 0

    for (let i = lag; i < returns.length; i++) {
      numerator += (returns[i] - mean) * (returns[i - lag] - mean)
    }

    for (let i = 0; i < returns.length; i++) {
      denominator += Math.pow(returns[i] - mean, 2)
    }

    return denominator === 0 ? 0 : numerator / denominator
  }

  private estimateAdaptationSpeed(returns: number[]): number {
    const volatilities: number[] = []
    const chunkSize = Math.max(5, Math.floor(returns.length / 10))

    for (let i = chunkSize; i <= returns.length; i += chunkSize) {
      const chunk = returns.slice(i - chunkSize, i)
      volatilities.push(this.calculateVolatility(chunk))
    }

    if (volatilities.length < 2) return 0.5

    let changes = 0
    for (let i = 1; i < volatilities.length; i++) {
      changes += Math.abs(volatilities[i] - volatilities[i - 1])
    }

    return Math.min(changes / volatilities.length, 1)
  }

  private classifyRegime(metrics: MarketMetrics): 'accumulation' | 'distribution' | 'trending' | 'ranging' | 'crisis' {
    const { volatility, trend, momentum, networkStress } = metrics

    if (networkStress > 0.7 && volatility > 0.05) return 'crisis'
    if (Math.abs(trend) > 0.1 && Math.abs(momentum) > 0.05) return 'trending'
    if (volatility < 0.02 && Math.abs(trend) < 0.05) return 'ranging'
    if (trend > 0 && momentum > 0) return 'accumulation'
    return 'distribution'
  }

  private assessStability(metrics: MarketMetrics): number {
    const { volatility, networkStress, adaptationSpeed } = metrics
    
    const volStability = Math.max(0, 1 - volatility * 10)
    const networkStability = 1 - networkStress
    const adaptStability = 1 - Math.abs(adaptationSpeed - 0.5) * 2
    
    return (volStability + networkStability + adaptStability) / 3
  }

  private calculateComplexityScore(metrics: MarketMetrics): number {
    const { volatility, networkStress, adaptationSpeed } = metrics
    
    const volComplexity = Math.min(volatility * 200, 40)
    const networkComplexity = networkStress * 30
    const adaptComplexity = Math.abs(adaptationSpeed - 0.5) * 60
    
    return Math.min(volComplexity + networkComplexity + adaptComplexity, 100)
  }

  private assessRisk(metrics: MarketMetrics, complexityScore: number): 'low' | 'medium' | 'high' | 'extreme' {
    if (complexityScore > 80 || metrics.networkStress > 0.8) return 'extreme'
    if (complexityScore > 60 || metrics.volatility > 0.04) return 'high'
    if (complexityScore > 40 || metrics.volatility > 0.02) return 'medium'
    return 'low'
  }

  private generateSignals(
    regime: string,
    metrics: MarketMetrics,
    stability: number
  ): Signal[] {
    const signals: Signal[] = []

    if (regime === 'crisis') {
      signals.push({
        type: 'warning',
        strength: 0.9,
        reason: 'Market in crisis regime - high network stress detected',
        confidence: 0.85
      })
    }

    if (regime === 'accumulation' && stability > 0.6) {
      signals.push({
        type: 'buy',
        strength: Math.min(metrics.momentum * 2, 0.8),
        reason: 'Accumulation phase with positive momentum',
        confidence: stability
      })
    }

    if (regime === 'distribution' && metrics.momentum < -0.02) {
      signals.push({
        type: 'sell',
        strength: Math.min(Math.abs(metrics.momentum) * 2, 0.8),
        reason: 'Distribution phase with negative momentum',
        confidence: stability
      })
    }

    if (metrics.volatility < 0.01 && Math.abs(metrics.trend) < 0.02) {
      signals.push({
        type: 'hold',
        strength: 0.5,
        reason: 'Low volatility ranging market',
        confidence: 0.7
      })
    }

    if (metrics.adaptationSpeed > 0.8) {
      signals.push({
        type: 'warning',
        strength: 0.6,
        reason: 'Rapid adaptation detected - potential regime change',
        confidence: 0.6
      })
    }

    return signals
  }
}