# Complexity Economics Investment Insights App

An interactive investment analysis application that applies complexity economics principles to help investors understand market dynamics and make informed decisions.

## Features

### 📊 Core Analysis Tools

1. **Market Regime Detection**
   - Identifies current market phase (accumulation, distribution, trending, ranging, crisis)
   - Provides stability assessment and complexity scoring
   - Real-time regime transitions monitoring

2. **Cobweb Model Analysis**
   - Simulates price formation dynamics
   - Tracks expectation formation and forecast errors
   - Identifies stable, cyclical, or chaotic market behavior
   - Interactive parameter adjustment for scenario testing

3. **Network Effects & Contagion Risk**
   - Visualizes market interconnections
   - Simulates shock propagation through the financial network
   - Assesses systemic risk and vulnerability
   - Provides risk management recommendations

4. **Investment Signal Generation**
   - Buy/sell/hold signals based on complexity metrics
   - Confidence levels for each signal
   - Risk-adjusted recommendations

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How to Use

### Dashboard Overview
The main dashboard displays:
- **Current Price & Trend**: Real-time price tracking with trend indicators
- **Market Regime**: Current market phase classification
- **Complexity Score**: 0-100 scale measuring market complexity
- **Systemic Risk**: Percentage risk of contagion effects

### Interactive Features

#### 1. Cobweb Analysis Panel
Adjust parameters to see how different market conditions affect price dynamics:
- **Learning Rate (w)**: How quickly agents adapt expectations (0-1)
- **Supply Steepness (γ)**: Market supply responsiveness
- **Demand Slope (b)**: Price sensitivity of demand

#### 2. Network Visualization
- Click nodes to select them for shock simulation
- Adjust shock magnitude slider
- Click "Simulate Shock" to see contagion effects
- Red nodes indicate affected areas

#### 3. Control Panel
- **Generate New Data**: Create new market scenarios
- **Re-analyze Regime**: Update market regime classification
- **Update Risk Assessment**: Refresh systemic risk calculations

## Key Concepts

### Complexity Economics Principles Applied

1. **Adaptive Expectations**: Markets don't instantly reach equilibrium; agents learn and adapt over time
2. **Non-linear Dynamics**: Small changes can have large effects (butterfly effect)
3. **Network Effects**: Markets are interconnected; shocks can cascade
4. **Regime Switching**: Markets transition between different behavioral states
5. **Emergent Behavior**: Complex patterns arise from simple agent interactions

### Investment Insights

The app helps investors by:
- **Identifying Market Regimes**: Know when to be aggressive vs. defensive
- **Predicting Volatility Clusters**: Complexity metrics signal upcoming volatility
- **Assessing Contagion Risk**: Understand systemic vulnerabilities
- **Timing Market Entry/Exit**: Use regime transitions and signals
- **Risk Management**: Get specific recommendations based on market conditions

## Technical Architecture

### Frontend
- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Recharts**: Data visualization

### State Management
- **Zustand**: Lightweight state management
- **Math.js**: Mathematical computations

### Models
- `CobwebModel`: Price dynamics simulation
- `MarketRegimeAnalyzer`: Market phase classification
- `NetworkEffectsModel`: Contagion risk assessment

## Development

### Project Structure
```
complexity-invest-app/
├── app/                 # Next.js app router
├── components/          # React components
│   ├── Dashboard.tsx
│   ├── PriceChart.tsx
│   ├── CobwebAnalysis.tsx
│   └── NetworkVisualization.tsx
├── lib/                 # Core logic
│   ├── models/         # Economic models
│   └── store/          # State management
└── public/             # Static assets
```

### Build for Production
```bash
npm run build
npm start
```

## Future Enhancements

- [ ] Real-time market data integration
- [ ] Portfolio optimization based on complexity metrics
- [ ] Machine learning for regime prediction
- [ ] Backtesting framework
- [ ] Multi-asset correlation analysis
- [ ] Export analysis reports
- [ ] Mobile responsive design
- [ ] API for programmatic access

## License

MIT

## Acknowledgments

Based on complexity economics theories from:
- Santa Fe Institute's Complexity Economics MOOC
- Brock & Hommes Cobweb Models
- Network theory in financial markets
- Agent-based computational economics

---

*Built with complexity economics principles to help investors navigate uncertain markets*