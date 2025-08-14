import { NextRequest, NextResponse } from 'next/server';
import { RealSentimentAPIs } from '@/lib/services/realSentimentAPIs';

const sentimentAPIs = new RealSentimentAPIs();

export async function GET(request: NextRequest) {
  try {
    // Test Polygon.io first (premium), then NewsAPI
    if (process.env.POLYGON_KEY) {
      console.log('Testing Polygon.io integration...');
      const testResult = await sentimentAPIs.getPolygonSentiment('AAPL', process.env.POLYGON_KEY);
      
      return NextResponse.json({
        success: true,
        api: 'Polygon.io (AI Enhanced)',
        status: 'active',
        testSymbol: 'AAPL',
        result: {
          articlesFound: testResult.articleCount,
          totalArticles: testResult.totalArticles,
          sentimentScore: testResult.score,
          confidence: testResult.averageConfidence,
          aiInsights: testResult.insights?.length || 0,
          topHeadlines: testResult.topHeadlines?.slice(0, 3) || [],
          sources: testResult.sources?.slice(0, 3) || [],
          sampleInsight: testResult.insights?.[0] || null
        }
      });
    } else if (process.env.NEWSAPI_KEY) {
      console.log('Testing NewsAPI integration...');
      const testResult = await sentimentAPIs.getNewsAPISentiment('AAPL', process.env.NEWSAPI_KEY);
      
      return NextResponse.json({
        success: true,
        api: 'NewsAPI.org',
        status: 'active',
        testSymbol: 'AAPL',
        result: {
          articlesFound: testResult.articleCount,
          totalArticles: testResult.totalArticles,
          sentimentScore: testResult.score,
          topHeadlines: testResult.topHeadlines?.slice(0, 3) || [],
          sources: testResult.sources?.slice(0, 3) || []
        }
      });
    } else {
      return NextResponse.json({
        success: false,
        error: 'No news API keys configured',
        status: 'inactive'
      });
    }
  } catch (error) {
    console.error('News API test error:', error);
    return NextResponse.json({
      success: false,
      error: 'Failed to test news APIs',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}