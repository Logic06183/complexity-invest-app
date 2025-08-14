import { atan, multiply, add, subtract, divide } from 'mathjs'

export interface CobwebParams {
  a: number // Demand intercept
  b: number // Demand slope
  gamma: number // Supply curve steepness
  w: number // Learning rate (0-1)
  pBar: number // Reference price
  initialPrice: number
  steps: number
}

export interface CobwebResult {
  prices: number[]
  quantities: number[]
  expectedPrices: number[]
  forecastErrors: number[]
  regime: 'stable' | 'cyclical' | 'chaotic'
}

export class CobwebModel {
  private params: CobwebParams

  constructor(params: CobwebParams) {
    this.params = params
  }

  private demand(price: number): number {
    return this.params.a - this.params.b * price
  }

  private supply(expectedPrice: number): number {
    const { gamma, pBar } = this.params
    const term1 = Number(atan(multiply(-gamma, pBar)))
    const term2 = Number(atan(multiply(gamma, subtract(expectedPrice, pBar))))
    return -term1 + term2
  }

  private findEquilibriumPrice(expectedPrice: number): number {
    let low = 0.01
    let high = 100
    const tolerance = 0.0001
    
    while (high - low > tolerance) {
      const mid = (low + high) / 2
      const excess = this.demand(mid) - this.supply(expectedPrice)
      
      if (Math.abs(excess) < tolerance) {
        return mid
      }
      
      if (excess > 0) {
        low = mid
      } else {
        high = mid
      }
    }
    
    return (low + high) / 2
  }

  simulate(): CobwebResult {
    const { w, initialPrice, steps } = this.params
    const prices: number[] = [initialPrice]
    const quantities: number[] = []
    const expectedPrices: number[] = [initialPrice]
    const forecastErrors: number[] = []

    for (let t = 1; t < steps; t++) {
      const expectedPrice = (1 - w) * expectedPrices[t - 1] + w * prices[t - 1]
      expectedPrices.push(expectedPrice)
      
      const currentPrice = this.findEquilibriumPrice(expectedPrice)
      prices.push(currentPrice)
      
      const quantity = this.demand(currentPrice)
      quantities.push(quantity)
      
      const error = currentPrice - expectedPrice
      forecastErrors.push(error)
    }

    const regime = this.classifyRegime(prices)
    
    return {
      prices,
      quantities,
      expectedPrices,
      forecastErrors,
      regime
    }
  }

  private classifyRegime(prices: number[]): 'stable' | 'cyclical' | 'chaotic' {
    const lastQuarter = prices.slice(-Math.floor(prices.length / 4))
    const variance = this.calculateVariance(lastQuarter)
    const cyclicality = this.detectCyclicality(lastQuarter)
    
    if (variance < 0.01) return 'stable'
    if (cyclicality > 0.7) return 'cyclical'
    return 'chaotic'
  }

  private calculateVariance(data: number[]): number {
    const mean = data.reduce((a, b) => a + b, 0) / data.length
    const squaredDiffs = data.map(x => Math.pow(x - mean, 2))
    return squaredDiffs.reduce((a, b) => a + b, 0) / data.length
  }

  private detectCyclicality(data: number[]): number {
    if (data.length < 4) return 0
    
    let peakCount = 0
    for (let i = 1; i < data.length - 1; i++) {
      if (data[i] > data[i - 1] && data[i] > data[i + 1]) {
        peakCount++
      }
    }
    
    const expectedPeaks = data.length / 4
    return Math.min(peakCount / expectedPeaks, 1)
  }
}