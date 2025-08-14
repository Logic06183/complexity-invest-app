'use client'

import React, { useState } from 'react'
import { BookOpen, ChevronDown, ChevronUp, TrendingUp, Target, AlertTriangle, Network, Activity, Brain, Compass } from 'lucide-react'

export default function ComplexityEconomicsGuide() {
  const [activeSection, setActiveSection] = useState<string | null>(null)

  const toggleSection = (section: string) => {
    setActiveSection(activeSection === section ? null : section)
  }

  const guideData = [
    {
      id: 'market-regimes',
      icon: <TrendingUp className="w-5 h-5" />,
      title: 'Market Regime Detection',
      subtitle: 'Understanding Market Phases Through Complexity Lens',
      content: {
        theory: `Unlike traditional technical analysis, complexity economics views markets as evolving systems with distinct behavioral phases. Each regime represents a different underlying structure of agent interactions and expectation formation.`,
        indicators: [
          {
            name: 'Accumulation',
            meaning: 'Smart money quietly building positions',
            complexity: 'Low volatility, high learning rates, strong fundamentals driving slow price appreciation',
            signals: 'Buy on dips, increase position sizes',
            risk: 'Low - Market structure is stable and predictable'
          },
          {
            name: 'Distribution',
            meaning: 'Informed investors taking profits',
            complexity: 'Increasing volatility, mixed signals, price-expectation divergence',
            signals: 'Reduce positions, take profits',
            risk: 'Medium - Transition period with unclear direction'
          },
          {
            name: 'Trending',
            meaning: 'Strong directional momentum',
            complexity: 'High feedback loops, herding behavior, momentum persistence',
            signals: 'Follow the trend, momentum strategies work',
            risk: 'Medium - Risk of sudden reversals when trend breaks'
          },
          {
            name: 'Ranging',
            meaning: 'Market equilibrium, limited new information',
            complexity: 'Low complexity, mean reversion dominates, predictable oscillations',
            signals: 'Range trading, sell high/buy low',
            risk: 'Low - Predictable but limited profit opportunities'
          },
          {
            name: 'Crisis',
            meaning: 'System breakdown, extreme uncertainty',
            complexity: 'Maximum complexity, non-linear responses, unpredictable cascades',
            signals: 'Capital preservation, wait for clarity',
            risk: 'Extreme - Normal correlations break down'
          }
        ],
        decisionFramework: `
        1. **Regime Identification**: Use volatility, momentum, and network stress to classify current state
        2. **Strategy Adaptation**: Each regime requires different approaches (trend-following vs. mean-reversion)
        3. **Risk Management**: Adjust position sizes based on regime stability
        4. **Transition Signals**: Watch for complexity score changes indicating regime shifts
        `
      }
    },
    {
      id: 'complexity-scoring',
      icon: <Brain className="w-5 h-5" />,
      title: 'Complexity Scoring (0-100)',
      subtitle: 'Measuring Market Uncertainty and Non-Linearity',
      content: {
        theory: `Complexity score quantifies how far the market deviates from simple, predictable behavior. High complexity indicates multiple competing forces, non-linear feedback loops, and higher uncertainty about future states.`,
        indicators: [
          {
            name: 'Low (0-30)',
            meaning: 'Simple, predictable market behavior',
            complexity: 'Linear relationships, stable correlations, low volatility clustering',
            signals: 'Traditional analysis works well, safe to use higher leverage',
            risk: 'Low - Standard risk models are reliable'
          },
          {
            name: 'Medium (30-60)',
            meaning: 'Moderate complexity with some non-linear effects',
            complexity: 'Some feedback loops, occasional volatility spikes, changing correlations',
            signals: 'Mix of traditional and adaptive strategies',
            risk: 'Medium - Monitor for complexity increases'
          },
          {
            name: 'High (60-80)',
            meaning: 'Complex system with strong interdependencies',
            complexity: 'Strong feedback loops, volatility clustering, regime instability',
            signals: 'Favor adaptive strategies, reduce position sizes',
            risk: 'High - Fat tail risks increase significantly'
          },
          {
            name: 'Extreme (80-100)',
            meaning: 'Chaotic behavior, system at breaking point',
            complexity: 'Non-linear cascades, correlation breakdowns, unpredictable dynamics',
            signals: 'Defensive positioning, minimal exposure',
            risk: 'Extreme - Black swan events become likely'
          }
        ],
        decisionFramework: `
        1. **Complexity Trending**: Rising scores warn of instability ahead
        2. **Strategy Selection**: High complexity favors defensive, adaptive approaches
        3. **Position Sizing**: Inverse relationship - higher complexity = smaller positions
        4. **Diversification**: High complexity requires broader diversification as correlations become unstable
        `
      }
    },
    {
      id: 'sentiment-analysis',
      icon: <Activity className="w-5 h-5" />,
      title: 'Multi-Dimensional Sentiment',
      subtitle: 'Behavioral Finance Through Complexity Economics',
      content: {
        theory: `Traditional sentiment is binary (bullish/bearish). Complexity economics recognizes that sentiment operates at multiple scales: individual stock factors, market-wide mood, and macroeconomic context, each with different feedback loops and time horizons.`,
        indicators: [
          {
            name: 'Stock-Specific Sentiment',
            meaning: 'Company-focused investor emotions',
            complexity: 'Reflects specific catalysts, earnings, management changes',
            signals: 'When divergent from market sentiment, indicates alpha opportunities',
            risk: 'Company-specific risks, not diversifiable'
          },
          {
            name: 'Market-Wide Sentiment',
            meaning: 'General investor risk appetite',
            complexity: 'Captures broad market mood, sector rotation, risk-on/risk-off',
            signals: 'Extreme readings often contrarian indicators',
            risk: 'Systematic risk affecting all assets'
          },
          {
            name: 'Economic Sentiment',
            meaning: 'Macro-economic outlook confidence',
            complexity: 'Fed policy expectations, growth outlook, inflation fears',
            signals: 'Drives long-term asset allocation decisions',
            risk: 'Policy risks, economic cycle risks'
          }
        ],
        decisionFramework: `
        1. **Sentiment Divergence**: When stock-specific differs from market-wide, investigate opportunities
        2. **Extreme Readings**: Very high/low sentiment often marks turning points
        3. **Confidence Weighting**: Higher confidence scores deserve more weight in decisions
        4. **Source Analysis**: Weight decisions by data source reliability
        `
      }
    },
    {
      id: 'network-effects',
      icon: <Network className="w-5 h-5" />,
      title: 'Network Effects & Contagion',
      subtitle: 'Systemic Risk Through Interconnection Analysis',
      content: {
        theory: `Markets aren't collections of independent assets—they're networks where shocks propagate through interconnections. Complexity economics maps these networks to predict how local shocks become systemic crises.`,
        indicators: [
          {
            name: 'Network Stress',
            meaning: 'System-wide tension and vulnerability',
            complexity: 'Measures how easily shocks propagate through the system',
            signals: 'High stress warns of coming volatility spikes',
            risk: 'Systemic - affects entire market structure'
          },
          {
            name: 'Contagion Risk',
            meaning: 'Probability of shock cascades',
            complexity: 'Based on asset correlations and interconnectedness',
            signals: 'Reduce correlated positions when risk is high',
            risk: 'Portfolio-wide - diversification may fail'
          },
          {
            name: 'Systemic Importance',
            meaning: 'Which assets/sectors are most connected',
            complexity: 'Identifies key nodes whose failure triggers cascades',
            signals: 'Monitor systemically important assets closely',
            risk: 'Concentration - over-exposure to key nodes'
          }
        ],
        decisionFramework: `
        1. **Contagion Mapping**: Understand how your positions connect to systemic nodes
        2. **Stress Testing**: Model portfolio performance under network breakdown scenarios  
        3. **Correlation Monitoring**: Watch for rising correlations indicating network stress
        4. **Diversification Strategy**: True diversification requires understanding network structure
        `
      }
    },
    {
      id: 'expectation-dynamics',
      icon: <Target className="w-5 h-5" />,
      title: 'Expectation Formation & Learning',
      subtitle: 'How Market Participants Adapt and Create Feedback Loops',
      content: {
        theory: `Unlike efficient market theory's instant price discovery, complexity economics studies how investors actually form expectations—often creating self-reinforcing cycles and persistent mispricings.`,
        indicators: [
          {
            name: 'Adaptive Learning Rate',
            meaning: 'How quickly investors update beliefs',
            complexity: 'Fast learning creates volatility, slow learning creates trends',
            signals: 'Learning rate changes signal regime transitions',
            risk: 'Behavioral - systematic forecast errors'
          },
          {
            name: 'Forecast Error Patterns',
            meaning: 'Systematic mistakes in price predictions',
            complexity: 'Persistent errors indicate learning failures or structural changes',
            signals: 'Exploit persistent forecast biases',
            risk: 'Model - your models may have same biases'
          },
          {
            name: 'Herding Indicators',
            meaning: 'Strength of collective behavior',
            complexity: 'Strong herding amplifies trends but increases crash risk',
            signals: 'Contrarian opportunities when herding is extreme',
            risk: 'Crowding - popular trades become dangerous'
          }
        ],
        decisionFramework: `
        1. **Learning Pattern Recognition**: Identify when market learning breaks down
        2. **Expectation Gaps**: Find assets where expectations diverge from fundamentals
        3. **Feedback Loop Analysis**: Understand self-reinforcing market dynamics
        4. **Contrarian Timing**: Use herding extremes to time counter-trend positions
        `
      }
    }
  ]

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center mb-2">
          <BookOpen className="w-6 h-6 mr-3 text-blue-600" />
          <h2 className="text-xl font-bold text-gray-900">Complexity Economics Investment Guide</h2>
        </div>
        <p className="text-gray-600 text-sm">
          Understanding how complexity theory transforms market analysis and investment decisions
        </p>
      </div>

      <div className="divide-y divide-gray-200">
        {guideData.map((section) => (
          <div key={section.id} className="p-4">
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex items-center justify-between text-left hover:bg-gray-50 p-2 rounded-lg transition-colors"
            >
              <div className="flex items-center">
                <div className="text-blue-600 mr-3">{section.icon}</div>
                <div>
                  <h3 className="font-semibold text-gray-900">{section.title}</h3>
                  <p className="text-sm text-gray-600">{section.subtitle}</p>
                </div>
              </div>
              {activeSection === section.id ? 
                <ChevronUp className="w-5 h-5 text-gray-400" /> : 
                <ChevronDown className="w-5 h-5 text-gray-400" />
              }
            </button>

            {activeSection === section.id && (
              <div className="mt-4 pl-10 space-y-4">
                {/* Theory */}
                <div className="p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
                    <Brain className="w-4 h-4 mr-2" />
                    Complexity Economics Theory
                  </h4>
                  <p className="text-blue-800 text-sm leading-relaxed">{section.content.theory}</p>
                </div>

                {/* Indicators */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                    <Compass className="w-4 h-4 mr-2" />
                    Interpretation Guide
                  </h4>
                  <div className="space-y-3">
                    {section.content.indicators.map((indicator, idx) => (
                      <div key={idx} className="border border-gray-200 rounded-lg p-4">
                        <div className="font-medium text-gray-900 mb-2">{indicator.name}</div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                          <div>
                            <span className="font-medium text-gray-600">Meaning:</span>
                            <p className="text-gray-700">{indicator.meaning}</p>
                          </div>
                          <div>
                            <span className="font-medium text-gray-600">Complexity View:</span>
                            <p className="text-gray-700">{indicator.complexity}</p>
                          </div>
                          <div>
                            <span className="font-medium text-green-600">Trading Signals:</span>
                            <p className="text-gray-700">{indicator.signals}</p>
                          </div>
                          <div>
                            <span className="font-medium text-red-600">Risk Assessment:</span>
                            <p className="text-gray-700">{indicator.risk}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decision Framework */}
                <div className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-2 flex items-center">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Investment Decision Framework
                  </h4>
                  <div className="text-green-800 text-sm whitespace-pre-line leading-relaxed">
                    {section.content.decisionFramework}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Reference */}
      <div className="p-6 bg-gray-50 border-t border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-3">Quick Reference: Complexity Signals</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-3 bg-green-100 rounded">
            <div className="font-semibold text-green-800">LOW COMPLEXITY</div>
            <div className="text-green-700">• Traditional analysis works<br/>• Higher leverage OK<br/>• Trend/momentum strategies</div>
          </div>
          <div className="p-3 bg-yellow-100 rounded">
            <div className="font-semibold text-yellow-800">RISING COMPLEXITY</div>
            <div className="text-yellow-700">• Reduce position sizes<br/>• Monitor closely<br/>• Prepare for volatility</div>
          </div>
          <div className="p-3 bg-orange-100 rounded">
            <div className="font-semibold text-orange-800">HIGH COMPLEXITY</div>
            <div className="text-orange-700">• Defensive positioning<br/>• Adaptive strategies<br/>• Broad diversification</div>
          </div>
          <div className="p-3 bg-red-100 rounded">
            <div className="font-semibold text-red-800">EXTREME COMPLEXITY</div>
            <div className="text-red-700">• Capital preservation<br/>• Minimal exposure<br/>• Wait for clarity</div>
          </div>
        </div>
      </div>
    </div>
  )
}