import { NextResponse } from 'next/server';
import { RealSentimentAPIs } from '@/lib/services/realSentimentAPIs';

const sentimentAPIs = new RealSentimentAPIs();

export async function GET() {
  try {
    const fearGreedData = await sentimentAPIs.getFearGreedIndex();
    return NextResponse.json(fearGreedData);
  } catch (error) {
    console.error('Error fetching Fear & Greed Index:', error);
    return NextResponse.json({
      value: 50,
      classification: 'neutral',
      timestamp: new Date().toISOString(),
      source: 'fallback',
      error: 'Failed to fetch real data'
    });
  }
}