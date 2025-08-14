import { create } from 'zustand'
import { CobwebModel, CobwebParams, CobwebResult } from '../models/cobweb'
import { MarketRegimeAnalyzer, RegimeAnalysis } from '../models/marketRegime'
import { NetworkEffectsModel } from '../models/networkEffects'

interface InvestmentStore {
  // Price data
  priceHistory: number[]
  currentPrice: number
  
  // Cobweb model
  cobwebParams: CobwebParams
  cobwebResult: CobwebResult | null
  
  // Market regime
  regimeAnalysis: RegimeAnalysis | null
  
  // Network effects
  networkModel: NetworkEffectsModel | null
  networkShockResult: any | null
  systemicRisk: any | null
  
  // Actions
  setPriceHistory: (prices: number[]) => void
  updateCobwebParams: (params: Partial<CobwebParams>) => void
  runCobwebSimulation: () => void
  analyzeMarketRegime: () => void
  initializeNetwork: () => void
  simulateNetworkShock: (nodeId: string, magnitude: number) => void
  assessSystemicRisk: () => void
  generateSampleData: () => void
}

export const useInvestmentStore = create<InvestmentStore>((set, get) => ({
  // Initial state
  priceHistory: [],
  currentPrice: 100,
  
  cobwebParams: {
    a: 100,
    b: 1,
    gamma: 3,
    w: 0.5,
    pBar: 50,
    initialPrice: 50,
    steps: 100
  },
  
  cobwebResult: null,
  regimeAnalysis: null,
  networkModel: null,
  networkShockResult: null,
  systemicRisk: null,
  
  // Actions
  setPriceHistory: (prices) => set({ priceHistory: prices, currentPrice: prices[prices.length - 1] || 100 }),
  
  updateCobwebParams: (params) => set((state) => ({
    cobwebParams: { ...state.cobwebParams, ...params }
  })),
  
  runCobwebSimulation: () => {
    const { cobwebParams } = get()
    const model = new CobwebModel(cobwebParams)
    const result = model.simulate()
    set({ cobwebResult: result })
  },
  
  analyzeMarketRegime: () => {
    const { priceHistory } = get()
    if (priceHistory.length < 10) {
      console.warn('Not enough price data for regime analysis')
      return
    }
    const analyzer = new MarketRegimeAnalyzer(priceHistory)
    const analysis = analyzer.analyzeRegime()
    set({ regimeAnalysis: analysis })
  },
  
  initializeNetwork: () => {
    const model = new NetworkEffectsModel(25)
    set({ networkModel: model })
  },
  
  simulateNetworkShock: (nodeId, magnitude) => {
    const { networkModel } = get()
    if (!networkModel) {
      console.warn('Network model not initialized')
      return
    }
    const result = networkModel.simulateShock(nodeId, magnitude)
    set({ networkShockResult: result })
  },
  
  assessSystemicRisk: () => {
    const { networkModel } = get()
    if (!networkModel) {
      console.warn('Network model not initialized')
      return
    }
    const risk = networkModel.assessSystemicRisk()
    set({ systemicRisk: risk })
  },
  
  generateSampleData: () => {
    // Generate realistic price data with complexity economics characteristics
    const prices: number[] = [100]
    let price = 100
    let trend = 0
    let volatility = 0.02
    
    for (let i = 1; i < 200; i++) {
      // Add some regime switching
      if (i % 50 === 0) {
        trend = (Math.random() - 0.5) * 0.002
        volatility = 0.01 + Math.random() * 0.03
      }
      
      // Add network effects (sudden jumps)
      let networkShock = 0
      if (Math.random() < 0.05) {
        networkShock = (Math.random() - 0.5) * 0.1
      }
      
      // Calculate price change
      const randomWalk = (Math.random() - 0.5) * volatility
      const priceChange = price * (trend + randomWalk + networkShock)
      
      price = Math.max(price + priceChange, 10)
      prices.push(price)
    }
    
    set({ priceHistory: prices, currentPrice: price })
  }
}))