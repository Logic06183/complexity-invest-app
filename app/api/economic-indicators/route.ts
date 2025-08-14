import { NextResponse } from 'next/server';
import yahooFinance from 'yahoo-finance2';

export async function GET() {
  try {
    const indicators = await Promise.allSettled([
      yahooFinance.quote('^VIX'),
      yahooFinance.quote('^TNX'),
      yahooFinance.quote('DX-Y.NYB'),
      yahooFinance.quote('CL=F')
    ]);

    const [vixResult, treasuryResult, dollarResult, oilResult] = indicators;

    return NextResponse.json({
      vix: vixResult.status === 'fulfilled' ? vixResult.value.regularMarketPrice : 20,
      treasuryYield: treasuryResult.status === 'fulfilled' ? treasuryResult.value.regularMarketPrice : 4.5,
      dollarIndex: dollarResult.status === 'fulfilled' ? dollarResult.value.regularMarketPrice : 104,
      oilPrice: oilResult.status === 'fulfilled' ? oilResult.value.regularMarketPrice : 80,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error fetching economic indicators:', error);
    
    // Return mock data if API fails
    return NextResponse.json({
      vix: 20 + Math.random() * 10,
      treasuryYield: 4.5 + Math.random() * 2,
      dollarIndex: 104 + Math.random() * 5,
      oilPrice: 80 + Math.random() * 20,
      timestamp: new Date().toISOString(),
      isMockData: true
    });
  }
}