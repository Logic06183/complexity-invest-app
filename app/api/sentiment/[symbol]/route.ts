import { NextRequest, NextResponse } from 'next/server';
import { SentimentAnalysisService } from '@/lib/services/sentimentAnalysisService';

const sentimentService = new SentimentAnalysisService();

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ symbol: string }> }
) {
  try {
    const params = await context.params;
    const symbol = params.symbol.toUpperCase();
    const sentimentData = await sentimentService.analyzeSentiment(symbol);
    
    return NextResponse.json(sentimentData);

  } catch (error) {
    console.error('Error fetching sentiment data:', error);
    
    // Return basic fallback data
    return NextResponse.json({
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
    });
  }
}