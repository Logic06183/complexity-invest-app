import axios from 'axios';

export interface MarketData {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap?: number;
  peRatio?: number;
  historicalPrices: { 
    date: string; 
    price: number;
    volume?: number;
    high?: number;
    low?: number;
    open?: number;
  }[];
  timestamp: string;
  isMockData?: boolean;
}

export interface SentimentData {
  overall: number; // -100 to +100
  stockSpecific: number;
  marketWide: number;
  economicSentiment: number;
  magnitude: number; // 0-100
  confidence: number; // 0-100
  sources: Array<{
    name: string;
    description: string;
    weight: number;
    lastUpdated: string;
    reliability: number;
  }>;
  keywords: {
    positive: string[];
    negative: string[];
    neutral: string[];
  };
  explanation: string;
  methodology: string;
  lastUpdated: string;
  trendDirection: 'improving' | 'declining' | 'stable';
}

export interface EconomicIndicators {
  vix: number;
  treasuryYield: number;
  dollarIndex: number;
  oilPrice: number;
  timestamp: string;
  isMockData?: boolean;
}

export class MarketDataService {
  private cache = new Map<string, { data: any; timestamp: number }>();
  private CACHE_DURATION = 60000; // 1 minute cache

  async getMarketData(symbol: string): Promise<MarketData> {
    const cacheKey = `market_${symbol}`;
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.data;
    }

    try {
      const response = await axios.get(`/api/market/${symbol}`);
      const marketData = response.data;
      
      this.cache.set(cacheKey, { data: marketData, timestamp: Date.now() });
      return marketData;

    } catch (error) {
      console.error('Error fetching market data:', error);
      throw new Error(`Failed to fetch data for ${symbol}`);
    }
  }

  async getMultipleStocks(symbols: string[]): Promise<MarketData[]> {
    const promises = symbols.map(symbol => this.getMarketData(symbol));
    const results = await Promise.allSettled(promises);
    
    return results
      .filter(result => result.status === 'fulfilled')
      .map(result => (result as PromiseFulfilledResult<MarketData>).value);
  }

  async getSentimentData(symbol: string): Promise<SentimentData> {
    const cacheKey = `sentiment_${symbol}`;
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION * 5) { // 5 min cache for sentiment
      return cached.data;
    }

    try {
      const response = await axios.get(`/api/sentiment/${symbol}`);
      const sentimentData = response.data;
      
      this.cache.set(cacheKey, { data: sentimentData, timestamp: Date.now() });
      return sentimentData;

    } catch (error) {
      console.error('Error getting sentiment data:', error);
      return {
        overall: 0,
        stockSpecific: 0,
        marketWide: 0,
        economicSentiment: 0,
        magnitude: 0,
        confidence: 50,
        sources: [],
        keywords: { positive: [], negative: [], neutral: [] },
        explanation: "Sentiment analysis temporarily unavailable",
        methodology: "Unable to process sentiment data at this time",
        lastUpdated: new Date().toISOString(),
        trendDirection: 'stable'
      };
    }
  }

  private generateRelevantKeywords(symbol: string): string[] {
    const generalKeywords = ['earnings', 'revenue', 'growth', 'market', 'investment'];
    const companyMap: { [key: string]: string[] } = {
      'AAPL': ['iphone', 'apple', 'technology', 'innovation'],
      'GOOGL': ['search', 'advertising', 'cloud', 'ai'],
      'MSFT': ['cloud', 'azure', 'software', 'enterprise'],
      'TSLA': ['electric', 'vehicles', 'battery', 'energy'],
      'AMZN': ['ecommerce', 'aws', 'logistics', 'retail'],
      'NVDA': ['gpu', 'ai', 'gaming', 'datacenter'],
      'META': ['social', 'metaverse', 'advertising', 'vr'],
      'SPY': ['market', 'index', 'economy', 'fed']
    };

    const specificKeywords = companyMap[symbol.toUpperCase()] || [];
    return [...generalKeywords, ...specificKeywords];
  }

  // Get popular trading symbols
  getPopularSymbols(): string[] {
    return [
      'SPY',   // S&P 500 ETF
      'QQQ',   // NASDAQ ETF
      'AAPL',  // Apple
      'GOOGL', // Google
      'MSFT',  // Microsoft
      'TSLA',  // Tesla
      'AMZN',  // Amazon
      'NVDA',  // NVIDIA
      'META',  // Meta
      'BTC-USD', // Bitcoin
      'GLD',   // Gold ETF
      'TLT'    // Treasury Bonds
    ];
  }

  // Get economic indicators
  async getEconomicIndicators(): Promise<EconomicIndicators> {
    const cacheKey = 'economic_indicators';
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION * 2) { // 2 min cache
      return cached.data;
    }

    try {
      const response = await axios.get('/api/economic-indicators');
      const indicators = response.data;
      
      this.cache.set(cacheKey, { data: indicators, timestamp: Date.now() });
      return indicators;
      
    } catch (error) {
      console.error('Error fetching economic indicators:', error);
      const fallbackData: EconomicIndicators = {
        vix: 20,
        treasuryYield: 4.5,
        dollarIndex: 104,
        oilPrice: 80,
        timestamp: new Date().toISOString(),
        isMockData: true
      };
      return fallbackData;
    }
  }
}