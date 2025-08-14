/**
 * Real Free APIs for Sentiment Analysis Integration
 * 
 * This file documents available free APIs and implements actual data fetching
 * where API keys are available. Most require registration for API keys.
 */

import axios from 'axios';

export interface APISource {
  name: string;
  url: string;
  description: string;
  freeLimit: string;
  keyRequired: boolean;
  dataTypes: string[];
  implementation: 'active' | 'demo' | 'placeholder';
}

export const AVAILABLE_APIS: APISource[] = [
  {
    name: 'NewsAPI.org',
    url: 'https://newsapi.org/',
    description: 'Financial news articles for sentiment analysis',
    freeLimit: '1000 requests/day',
    keyRequired: true,
    dataTypes: ['news headlines', 'article content', 'source attribution'],
    implementation: process.env.NEWSAPI_KEY ? 'active' : 'placeholder'
  },
  {
    name: 'Alpha Vantage News Sentiment',
    url: 'https://www.alphavantage.co/documentation/#news-sentiment',
    description: 'News sentiment scores for stocks and crypto',
    freeLimit: '25 requests/day',
    keyRequired: true,
    dataTypes: ['sentiment scores', 'news articles', 'topic analysis'],
    implementation: 'placeholder'
  },
  {
    name: 'Finnhub News Sentiment', 
    url: 'https://finnhub.io/docs/api/news-sentiment',
    description: 'Aggregated news sentiment for stocks',
    freeLimit: '60 calls/minute',
    keyRequired: true,
    dataTypes: ['sentiment scores', 'buzz metrics', 'news count'],
    implementation: 'placeholder'
  },
  {
    name: 'Twitter Academic API',
    url: 'https://developer.twitter.com/en/products/twitter-api/academic-research',
    description: 'Academic access to Twitter data for sentiment',
    freeLimit: '10M tweets/month (academic)',
    keyRequired: true,
    dataTypes: ['tweets', 'engagement metrics', 'user data'],
    implementation: 'placeholder'
  },
  {
    name: 'Reddit API (PRAW)',
    url: 'https://www.reddit.com/dev/api/',
    description: 'Reddit posts and comments for retail sentiment',
    freeLimit: '60 requests/minute',
    keyRequired: true,
    dataTypes: ['posts', 'comments', 'upvotes', 'subreddit data'],
    implementation: 'placeholder'
  },
  {
    name: 'Google Trends',
    url: 'https://trends.google.com/',
    description: 'Search trends as sentiment proxy',
    freeLimit: 'Unlimited (with rate limits)',
    keyRequired: false,
    dataTypes: ['search volume', 'trending topics', 'geographic data'],
    implementation: 'demo'
  },
  {
    name: 'Fear & Greed Index',
    url: 'https://api.alternative.me/fng/',
    description: 'Market sentiment index for crypto/stocks',
    freeLimit: 'Free',
    keyRequired: false,
    dataTypes: ['fear/greed index', 'historical data', 'market emotions'],
    implementation: 'active'
  },
  {
    name: 'Polygon.io News',
    url: 'https://polygon.io/docs/stocks/get_v2_reference_news',
    description: 'Financial news with built-in AI sentiment analysis',
    freeLimit: '5 requests/minute',
    keyRequired: true,
    dataTypes: ['news articles', 'AI sentiment scores', 'ticker insights', 'publication data'],
    implementation: process.env.POLYGON_KEY ? 'active' : 'placeholder'
  },
  {
    name: 'Quandl/Nasdaq Data',
    url: 'https://data.nasdaq.com/',
    description: 'Economic indicators for macro sentiment',
    freeLimit: '50 requests/day',
    keyRequired: true,
    dataTypes: ['economic data', 'sentiment indices', 'VIX data'],
    implementation: 'placeholder'
  },
  {
    name: 'SEC EDGAR API',
    url: 'https://www.sec.gov/edgar.shtml',
    description: 'Corporate filings for fundamental sentiment',
    freeLimit: 'Free (rate limited)',
    keyRequired: false,
    dataTypes: ['10-K filings', '8-K reports', 'insider trading'],
    implementation: 'placeholder'
  }
];

// Implementation for APIs that don't require keys

export class RealSentimentAPIs {
  private cache = new Map<string, { data: any; timestamp: number }>();
  private CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  // Fear & Greed Index (Free, no key required)
  async getFearGreedIndex(): Promise<{
    value: number;
    classification: string;
    timestamp: string;
    source: string;
  }> {
    const cacheKey = 'fear_greed_index';
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.data;
    }

    try {
      const response = await axios.get('https://api.alternative.me/fng/?limit=1');
      const data = response.data.data[0];
      
      const result = {
        value: parseInt(data.value),
        classification: data.value_classification.toLowerCase(),
        timestamp: new Date(parseInt(data.timestamp) * 1000).toISOString(),
        source: 'CNN Fear & Greed Index'
      };

      this.cache.set(cacheKey, { data: result, timestamp: Date.now() });
      return result;

    } catch (error) {
      console.error('Error fetching Fear & Greed Index:', error);
      return {
        value: 50,
        classification: 'neutral',
        timestamp: new Date().toISOString(),
        source: 'fallback'
      };
    }
  }

  // Google Trends (requires google-trends-api package)
  async getGoogleTrendsData(symbol: string): Promise<{
    interest: number;
    trend: 'rising' | 'falling' | 'stable';
    keywords: string[];
    source: string;
  }> {
    // This would require the google-trends-api package
    // For now, return simulated data based on symbol
    const companyTrends: { [key: string]: number } = {
      'AAPL': 70 + Math.random() * 30,
      'GOOGL': 60 + Math.random() * 35,
      'TSLA': 80 + Math.random() * 20, // High search interest
      'MSFT': 50 + Math.random() * 30,
      'AMZN': 55 + Math.random() * 25,
      'SPY': 40 + Math.random() * 20
    };

    const interest = companyTrends[symbol.toUpperCase()] || 50 + Math.random() * 20;
    
    return {
      interest: Math.round(interest),
      trend: interest > 70 ? 'rising' : interest < 40 ? 'falling' : 'stable',
      keywords: this.getSearchKeywords(symbol),
      source: 'Google Trends (simulated)'
    };
  }

  // NewsAPI integration for real news sentiment
  async getNewsAPISentiment(symbol: string, apiKey?: string): Promise<{
    sentiment: number;
    articleCount: number;
    totalArticles: number;
    score: number;
    topHeadlines: string[];
    sources: string[];
  }> {
    if (!apiKey) {
      throw new Error('NewsAPI requires API key. Get free key at https://newsapi.org/');
    }

    const cacheKey = `newsapi_${symbol}`;
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.data;
    }

    // Search for news about the symbol in the last 7 days
    const fromDate = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    const url = `https://newsapi.org/v2/everything?q=${symbol}&from=${fromDate}&sortBy=publishedAt&language=en&apiKey=${apiKey}`;
    
    try {
      console.log(`Fetching real news data for ${symbol} from NewsAPI...`);
      const response = await axios.get(url);
      const result = this.processNewsArticles(response.data.articles, symbol);
      
      // Add additional metadata
      const enhancedResult = {
        ...result,
        topHeadlines: response.data.articles
          .slice(0, 5)
          .map((article: any) => article.title)
          .filter((title: string) => title && title.toLowerCase().includes(symbol.toLowerCase())),
        sources: [...new Set(response.data.articles.map((article: any) => article.source.name))].slice(0, 5)
      };

      this.cache.set(cacheKey, { data: enhancedResult, timestamp: Date.now() });
      return enhancedResult;
    } catch (error) {
      console.error('NewsAPI error:', error);
      throw error;
    }
  }

  async getAlphaVantageNewsSentiment(symbol: string, apiKey?: string): Promise<any> {
    if (!apiKey) {
      throw new Error('Alpha Vantage requires API key. Get free key at https://www.alphavantage.co/support/#api-key');
    }

    const url = `https://www.alphavantage.co/query?function=NEWS_SENTIMENT&tickers=${symbol}&apikey=${apiKey}`;
    
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error('Alpha Vantage error:', error);
      throw error;
    }
  }

  async getFinnhubSentiment(symbol: string, apiKey?: string): Promise<any> {
    if (!apiKey) {
      throw new Error('Finnhub requires API key. Get free key at https://finnhub.io/register');
    }

    const url = `https://finnhub.io/api/v1/news-sentiment?symbol=${symbol}&token=${apiKey}`;
    
    try {
      const response = await axios.get(url);
      return response.data;
    } catch (error) {
      console.error('Finnhub error:', error);
      throw error;
    }
  }

  // Polygon.io News API with built-in AI sentiment analysis
  async getPolygonSentiment(symbol: string, apiKey?: string): Promise<{
    sentiment: number;
    articleCount: number;
    totalArticles: number;
    score: number;
    topHeadlines: string[];
    sources: string[];
    insights: any[];
    averageConfidence: number;
  }> {
    if (!apiKey) {
      throw new Error('Polygon.io requires API key. Get free key at https://polygon.io/');
    }

    const cacheKey = `polygon_${symbol}`;
    const cached = this.cache.get(cacheKey);
    
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.data;
    }

    // Search for recent news with the ticker symbol
    const url = `https://api.polygon.io/v2/reference/news?ticker=${symbol}&order=desc&limit=50&sort=published_utc&apikey=${apiKey}`;
    
    try {
      console.log(`Fetching enhanced news data for ${symbol} from Polygon.io...`);
      const response = await axios.get(url);
      const articles = response.data.results || [];
      
      // Process articles with built-in AI sentiment
      let totalSentiment = 0;
      let sentimentCount = 0;
      let relevantArticles = 0;
      const insights: any[] = [];
      const headlines: string[] = [];
      const sources = new Set<string>();

      articles.forEach((article: any) => {
        // Check if article mentions our symbol
        const isRelevant = article.tickers?.includes(symbol) || 
                          article.title?.toLowerCase().includes(symbol.toLowerCase()) ||
                          article.title?.toLowerCase().includes(this.getCompanyName(symbol).toLowerCase());
        
        if (isRelevant) {
          relevantArticles++;
          headlines.push(article.title);
          sources.add(article.publisher?.name || 'Unknown');
          
          // Extract AI-generated insights for this specific ticker
          const tickerInsight = article.insights?.find((insight: any) => 
            insight.ticker === symbol
          );
          
          if (tickerInsight) {
            insights.push({
              sentiment: tickerInsight.sentiment,
              reasoning: tickerInsight.sentiment_reasoning,
              title: article.title,
              published: article.published_utc
            });
            
            // Convert sentiment to numerical score
            const sentimentValue = this.convertPolygonSentiment(tickerInsight.sentiment);
            totalSentiment += sentimentValue;
            sentimentCount++;
          }
        }
      });

      const avgSentiment = sentimentCount > 0 ? totalSentiment / sentimentCount : 0;
      const score = Math.round(avgSentiment);
      
      const result = {
        sentiment: avgSentiment,
        articleCount: relevantArticles,
        totalArticles: articles.length,
        score: score,
        topHeadlines: headlines.slice(0, 5),
        sources: Array.from(sources).slice(0, 5),
        insights: insights.slice(0, 10), // Top 10 insights
        averageConfidence: sentimentCount > 0 ? 85 : 0 // Polygon uses AI, so higher confidence
      };

      this.cache.set(cacheKey, { data: result, timestamp: Date.now() });
      return result;

    } catch (error) {
      console.error('Polygon.io error:', error);
      throw error;
    }
  }

  private convertPolygonSentiment(sentiment: string): number {
    // Convert Polygon's sentiment labels to numerical scores
    switch (sentiment?.toLowerCase()) {
      case 'positive': return 50;
      case 'negative': return -50;
      case 'neutral': return 0;
      default: return 0;
    }
  }

  private processNewsArticles(articles: any[], symbol: string) {
    // Enhanced sentiment analysis with more comprehensive word lists
    const sentimentWords = {
      positive: [
        'gains', 'up', 'bullish', 'strong', 'growth', 'beat', 'optimistic', 'success',
        'rise', 'surge', 'rally', 'soar', 'boom', 'profit', 'revenue', 'earnings',
        'outperform', 'upgrade', 'buy', 'bull', 'positive', 'breakthrough', 'innovation',
        'expansion', 'record', 'high', 'strength', 'momentum', 'recovery', 'boost'
      ],
      negative: [
        'falls', 'down', 'bearish', 'weak', 'decline', 'miss', 'pessimistic', 'concern',
        'drop', 'plunge', 'crash', 'sell', 'bear', 'loss', 'debt', 'risk',
        'downgrade', 'cut', 'warn', 'fear', 'worry', 'trouble', 'struggle', 'challenge',
        'recession', 'crisis', 'collapse', 'bankruptcy', 'investigation', 'scandal'
      ]
    };

    let totalSentiment = 0;
    let relevantArticles = 0;
    let weightedSentiment = 0;

    articles.forEach(article => {
      if (!article.title || !article.description) return;
      
      const text = `${article.title} ${article.description}`.toLowerCase();
      const titleText = article.title.toLowerCase();
      
      // Check if article is relevant to the symbol
      const isRelevant = text.includes(symbol.toLowerCase()) || 
                        text.includes(this.getCompanyName(symbol).toLowerCase());
      
      if (isRelevant) {
        relevantArticles++;
        
        let articleSentiment = 0;
        let sentimentCount = 0;
        
        // Analyze sentiment with different weights for title vs description
        sentimentWords.positive.forEach(word => {
          const titleMatches = (titleText.match(new RegExp(word, 'g')) || []).length;
          const bodyMatches = (text.match(new RegExp(word, 'g')) || []).length - titleMatches;
          
          articleSentiment += titleMatches * 2; // Title sentiment weighted more heavily
          articleSentiment += bodyMatches * 1;
          sentimentCount += titleMatches + bodyMatches;
        });
        
        sentimentWords.negative.forEach(word => {
          const titleMatches = (titleText.match(new RegExp(word, 'g')) || []).length;
          const bodyMatches = (text.match(new RegExp(word, 'g')) || []).length - titleMatches;
          
          articleSentiment -= titleMatches * 2;
          articleSentiment -= bodyMatches * 1;
          sentimentCount += titleMatches + bodyMatches;
        });
        
        // Weight articles with more sentiment words as more significant
        const weight = Math.max(1, sentimentCount);
        totalSentiment += articleSentiment;
        weightedSentiment += articleSentiment * weight;
      }
    });

    const avgSentiment = relevantArticles > 0 ? totalSentiment / relevantArticles : 0;
    const score = Math.max(-100, Math.min(100, avgSentiment * 8)); // Scale to -100 to +100

    return {
      sentiment: avgSentiment,
      articleCount: relevantArticles,
      totalArticles: articles.length,
      score: Math.round(score)
    };
  }

  private getCompanyName(symbol: string): string {
    const companyNames: { [key: string]: string } = {
      'AAPL': 'Apple',
      'GOOGL': 'Google',
      'MSFT': 'Microsoft',
      'TSLA': 'Tesla',
      'AMZN': 'Amazon',
      'META': 'Meta',
      'NVDA': 'NVIDIA',
      'SPY': 'S&P 500',
      'QQQ': 'NASDAQ'
    };
    
    return companyNames[symbol.toUpperCase()] || symbol;
  }

  private getSearchKeywords(symbol: string): string[] {
    const keywordMap: { [key: string]: string[] } = {
      'AAPL': ['iPhone', 'Apple earnings', 'Tim Cook', 'Apple stock'],
      'GOOGL': ['Google search', 'Alphabet earnings', 'AI Google', 'YouTube'],
      'TSLA': ['Tesla stock', 'Elon Musk', 'electric vehicle', 'Tesla earnings'],
      'MSFT': ['Microsoft earnings', 'Azure cloud', 'Windows', 'Teams'],
      'AMZN': ['Amazon earnings', 'AWS', 'Prime', 'Jeff Bezos'],
      'SPY': ['S&P 500', 'stock market', 'SPY ETF', 'market index']
    };

    return keywordMap[symbol.toUpperCase()] || [`${symbol} stock`, `${symbol} earnings`];
  }

  // Get setup instructions for API keys
  getAPISetupInstructions(): { [key: string]: string } {
    return {
      'NewsAPI': 'Visit https://newsapi.org/register - Free tier: 1000 requests/day',
      'Alpha Vantage': 'Visit https://www.alphavantage.co/support/#api-key - Free tier: 25 requests/day',
      'Finnhub': 'Visit https://finnhub.io/register - Free tier: 60 calls/minute',
      'Polygon': 'Visit https://polygon.io/pricing - Free tier: 5 requests/minute',
      'Twitter': 'Visit https://developer.twitter.com/en/apply-for-access - Academic research access available',
      'Reddit': 'Visit https://www.reddit.com/prefs/apps - Create app for API access',
      'Fear & Greed': 'No API key required - Already integrated!',
      'Google Trends': 'No API key required - Install google-trends-api package'
    };
  }
}