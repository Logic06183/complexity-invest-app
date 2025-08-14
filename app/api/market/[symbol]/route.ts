import { NextRequest, NextResponse } from 'next/server';
import yahooFinance from 'yahoo-finance2';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ symbol: string }> }
) {
  const params = await context.params;
  const symbol = params.symbol.toUpperCase();
  
  try {
    
    // Get current quote
    const quote = await yahooFinance.quote(symbol);
    
    // Get historical data (last 100 days)
    const endDate = new Date();
    const startDate = new Date(Date.now() - 100 * 24 * 60 * 60 * 1000);
    
    const historical = await yahooFinance.historical(symbol, {
      period1: startDate,
      period2: endDate,
      interval: '1d'
    });

    const marketData = {
      symbol: symbol,
      price: (quote as any).regularMarketPrice || (quote as any).previousClose || 0,
      change: (quote as any).regularMarketChange || 0,
      changePercent: (quote as any).regularMarketChangePercent || 0,
      volume: (quote as any).regularMarketVolume || (quote as any).averageVolume || 0,
      marketCap: (quote as any).marketCap || 0,
      peRatio: (quote as any).forwardPE || (quote as any).trailingPE || null,
      historicalPrices: historical.map(h => ({
        date: h.date.toISOString().split('T')[0],
        price: h.close,
        volume: h.volume,
        high: h.high,
        low: h.low,
        open: h.open
      })),
      timestamp: new Date().toISOString()
    };

    return NextResponse.json(marketData);

  } catch (error) {
    console.error('Error fetching market data:', error);
    
    // Return mock data if API fails
    const mockData = {
      symbol: symbol,
      price: 400 + Math.random() * 100,
      change: (Math.random() - 0.5) * 10,
      changePercent: (Math.random() - 0.5) * 5,
      volume: Math.floor(Math.random() * 10000000),
      marketCap: Math.floor(Math.random() * 1000000000),
      peRatio: 15 + Math.random() * 20,
      historicalPrices: Array.from({ length: 30 }, (_, i) => ({
        date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        price: 400 + Math.random() * 100 + Math.sin(i / 5) * 20,
        volume: Math.floor(Math.random() * 1000000),
        high: 400 + Math.random() * 100 + 5,
        low: 400 + Math.random() * 100 - 5,
        open: 400 + Math.random() * 100
      })).reverse(),
      timestamp: new Date().toISOString(),
      isMockData: true
    };

    return NextResponse.json(mockData);
  }
}