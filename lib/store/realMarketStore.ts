import { create } from 'zustand';
import { MarketDataService, MarketData, SentimentData, EconomicIndicators } from '../services/marketDataService';
import { MarketRegimeAnalyzer, RegimeAnalysis } from '../models/marketRegime';
import { CobwebModel, CobwebParams } from '../models/cobweb';

interface RealMarketStore {
  // Market Data
  selectedSymbol: string;
  marketData: MarketData | null;
  sentimentData: SentimentData | null;
  economicIndicators: EconomicIndicators | null;
  watchlist: string[];
  
  // Analysis
  regimeAnalysis: RegimeAnalysis | null;
  cobwebAnalysis: any | null;
  
  // UI State
  isLoading: boolean;
  error: string | null;
  lastUpdated: Date | null;
  
  // Services
  marketService: MarketDataService;
  
  // Actions
  setSelectedSymbol: (symbol: string) => void;
  fetchMarketData: () => Promise<void>;
  fetchSentimentData: () => Promise<void>;
  fetchEconomicIndicators: () => Promise<void>;
  addToWatchlist: (symbol: string) => void;
  removeFromWatchlist: (symbol: string) => void;
  analyzeMarket: () => void;
  startAutoRefresh: () => void;
  stopAutoRefresh: () => void;
}

export const useRealMarketStore = create<RealMarketStore>((set, get) => ({
  // Initial state
  selectedSymbol: 'SPY',
  marketData: null,
  sentimentData: null,
  economicIndicators: null,
  watchlist: [
    // Market Indices
    'SPY', 'QQQ', 'IWM', 'VTI', 'DIA',
    // Technology
    'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'NVDA', 'META',
    // Finance
    'JPM', 'BRK-B', 'BAC', 'WFC', 'GS',
    // Healthcare  
    'JNJ', 'UNH', 'PFE', 'MRNA',
    // Energy
    'XOM', 'CVX', 'COP',
    // Crypto-related
    'COIN', 'MSTR',
    // Sector ETFs
    'XLK', 'XLF', 'XLE', 'XLV', 'XLI'
  ],
  regimeAnalysis: null,
  cobwebAnalysis: null,
  isLoading: false,
  error: null,
  lastUpdated: null,
  marketService: new MarketDataService(),
  
  // Actions
  setSelectedSymbol: (symbol: string) => {
    set({ selectedSymbol: symbol, marketData: null, regimeAnalysis: null });
    get().fetchMarketData();
  },
  
  fetchMarketData: async () => {
    const { selectedSymbol, marketService } = get();
    set({ isLoading: true, error: null });
    
    try {
      const data = await marketService.getMarketData(selectedSymbol);
      set({ 
        marketData: data, 
        isLoading: false, 
        lastUpdated: new Date() 
      });
      
      // Auto-analyze after fetching data
      get().analyzeMarket();
      
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Failed to fetch market data',
        isLoading: false 
      });
    }
  },
  
  fetchSentimentData: async () => {
    const { selectedSymbol, marketService } = get();
    
    try {
      const sentiment = await marketService.getSentimentData(selectedSymbol);
      set({ sentimentData: sentiment });
    } catch (error) {
      console.error('Failed to fetch sentiment data:', error);
    }
  },
  
  fetchEconomicIndicators: async () => {
    const { marketService } = get();
    
    try {
      const indicators = await marketService.getEconomicIndicators();
      set({ economicIndicators: indicators });
    } catch (error) {
      console.error('Failed to fetch economic indicators:', error);
    }
  },
  
  addToWatchlist: (symbol: string) => {
    const { watchlist } = get();
    if (!watchlist.includes(symbol.toUpperCase())) {
      set({ watchlist: [...watchlist, symbol.toUpperCase()] });
    }
  },
  
  removeFromWatchlist: (symbol: string) => {
    const { watchlist } = get();
    set({ watchlist: watchlist.filter(s => s !== symbol.toUpperCase()) });
  },
  
  analyzeMarket: () => {
    const { marketData } = get();
    if (!marketData || marketData.historicalPrices.length < 10) return;
    
    try {
      // Extract prices for analysis
      const prices = marketData.historicalPrices.map(h => h.price);
      
      // Regime analysis
      const analyzer = new MarketRegimeAnalyzer(prices);
      const regimeAnalysis = analyzer.analyzeRegime();
      
      // Cobweb analysis with real data
      const cobwebParams: CobwebParams = {
        a: 100,
        b: 1,
        gamma: 3,
        w: 0.5,
        pBar: prices[prices.length - 1], // Use current price as reference
        initialPrice: prices[0],
        steps: Math.min(100, prices.length)
      };
      
      const cobwebModel = new CobwebModel(cobwebParams);
      const cobwebResult = cobwebModel.simulate();
      
      set({ 
        regimeAnalysis,
        cobwebAnalysis: cobwebResult
      });
      
    } catch (error) {
      console.error('Analysis failed:', error);
      set({ error: 'Market analysis failed' });
    }
  },
  
  startAutoRefresh: () => {
    // Refresh every 5 minutes
    const interval = setInterval(() => {
      get().fetchMarketData();
      get().fetchSentimentData();
    }, 5 * 60 * 1000);
    
    // Store interval ID for cleanup
    (globalThis as any).marketRefreshInterval = interval;
  },
  
  stopAutoRefresh: () => {
    if ((globalThis as any).marketRefreshInterval) {
      clearInterval((globalThis as any).marketRefreshInterval);
      delete (globalThis as any).marketRefreshInterval;
    }
  }
}));