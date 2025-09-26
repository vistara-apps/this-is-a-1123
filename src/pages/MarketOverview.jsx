import React from 'react'
import Card from '../components/ui/Card'
import Chart from '../components/ui/Chart'
import Alert from '../components/ui/Alert'
import { TrendingUp, TrendingDown, Activity, Globe } from 'lucide-react'

const marketData = [
  { name: 'Mon', sp500: 4150, nasdaq: 12800, dow: 33200 },
  { name: 'Tue', sp500: 4180, nasdaq: 12950, dow: 33450 },
  { name: 'Wed', sp500: 4160, nasdaq: 12800, dow: 33300 },
  { name: 'Thu', sp500: 4220, nasdaq: 13100, dow: 33650 },
  { name: 'Fri', sp500: 4250, nasdaq: 13200, dow: 33800 },
]

const sectorPerformance = [
  { name: 'Technology', performance: 2.4, color: '#10b981' },
  { name: 'Healthcare', performance: 1.8, color: '#3b82f6' },
  { name: 'Financials', performance: 1.2, color: '#8b5cf6' },
  { name: 'Consumer Disc.', performance: 0.9, color: '#f59e0b' },
  { name: 'Industrials', performance: 0.6, color: '#ef4444' },
  { name: 'Energy', performance: -0.3, color: '#6b7280' },
]

const economicEvents = [
  { date: 'Jun 19', event: 'FOMC Meeting', impact: 'High', description: 'Federal Reserve interest rate decision' },
  { date: 'Jun 21', event: 'GDP Report', impact: 'Medium', description: 'Q2 preliminary GDP figures' },
  { date: 'Jun 26', event: 'Employment Data', impact: 'High', description: 'Non-farm payrolls for June' },
  { date: 'Jun 28', event: 'PCE Index', impact: 'Medium', description: 'Core inflation data' },
]

const marketSentiment = [
  { indicator: 'VIX Fear Index', value: '18.5', trend: 'down', status: 'Low Fear' },
  { indicator: 'Put/Call Ratio', value: '0.92', trend: 'up', status: 'Neutral' },
  { indicator: 'Bull/Bear Ratio', value: '2.3:1', trend: 'up', status: 'Bullish' },
  { indicator: 'Margin Debt', value: '$847B', trend: 'down', status: 'Declining' },
]

function MarketOverview() {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-h1 text-text-primary mb-2">Market Overview</h1>
        <p className="text-body text-text-secondary">
          Stay informed with curated market insights and economic trends.
        </p>
      </div>

      {/* Market Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-caption">S&P 500</p>
              <p className="text-2xl font-semibold text-text-primary">4,250.12</p>
              <div className="flex items-center mt-1">
                <TrendingUp className="h-4 w-4 text-success mr-1" />
                <span className="text-sm text-success">+1.8%</span>
              </div>
            </div>
            <div className="p-3 bg-success bg-opacity-10 rounded-lg">
              <Activity className="h-6 w-6 text-success" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-caption">NASDAQ</p>
              <p className="text-2xl font-semibold text-text-primary">13,200.45</p>
              <div className="flex items-center mt-1">
                <TrendingUp className="h-4 w-4 text-success mr-1" />
                <span className="text-sm text-success">+2.4%</span>
              </div>
            </div>
            <div className="p-3 bg-primary bg-opacity-10 rounded-lg">
              <Globe className="h-6 w-6 text-primary" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-caption">Dow Jones</p>
              <p className="text-2xl font-semibold text-text-primary">33,800.67</p>
              <div className="flex items-center mt-1">
                <TrendingUp className="h-4 w-4 text-success mr-1" />
                <span className="text-sm text-success">+1.2%</span>
              </div>
            </div>
            <div className="p-3 bg-accent bg-opacity-10 rounded-lg">
              <TrendingUp className="h-6 w-6 text-accent" />
            </div>
          </div>
        </Card>
      </div>

      {/* Market Chart */}
      <Card>
        <div className="mb-4">
          <h3 className="text-h3 text-text-primary mb-2">Market Performance</h3>
          <p className="text-caption">5-day performance comparison</p>
        </div>
        <Chart 
          data={marketData}
          dataKey="sp500"
          color="#3b82f6"
          height={300}
        />
      </Card>

      {/* Key Market Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="mb-4">
            <h3 className="text-h3 text-text-primary mb-2">Sector Performance</h3>
            <p className="text-caption">Today's sector winners and losers</p>
          </div>
          <div className="space-y-3">
            {sectorPerformance.map((sector, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-sm font-medium text-text-primary">{sector.name}</span>
                <div className="flex items-center">
                  <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                    <div 
                      className="h-2 rounded-full"
                      style={{ 
                        width: `${Math.abs(sector.performance) * 20}%`,
                        backgroundColor: sector.performance > 0 ? '#10b981' : '#ef4444'
                      }}
                    />
                  </div>
                  <span className={`text-sm font-medium ${
                    sector.performance > 0 ? 'text-success' : 'text-danger'
                  }`}>
                    {sector.performance > 0 ? '+' : ''}{sector.performance}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="mb-4">
            <h3 className="text-h3 text-text-primary mb-2">Market Sentiment</h3>
            <p className="text-caption">Key sentiment indicators</p>
          </div>
          <div className="space-y-4">
            {marketSentiment.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-primary">{item.indicator}</p>
                  <p className="text-caption">{item.status}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-text-primary">{item.value}</p>
                  <div className="flex items-center">
                    {item.trend === 'up' ? (
                      <TrendingUp className="h-3 w-3 text-success mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-danger mr-1" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Economic Calendar */}
      <Card>
        <div className="mb-6">
          <h3 className="text-h3 text-text-primary mb-2">Upcoming Economic Events</h3>
          <p className="text-caption">Key events that may impact markets</p>
        </div>
        <div className="space-y-4">
          {economicEvents.map((event, index) => (
            <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-1">
                  <span className="text-sm font-medium text-text-primary">{event.date}</span>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    event.impact === 'High' ? 'bg-danger bg-opacity-10 text-danger' :
                    event.impact === 'Medium' ? 'bg-warning bg-opacity-10 text-warning' :
                    'bg-gray-100 text-text-secondary'
                  }`}>
                    {event.impact} Impact
                  </span>
                </div>
                <p className="text-sm font-medium text-text-primary">{event.event}</p>
                <p className="text-caption mt-1">{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Weekly Summary */}
      <Card variant="featured">
        <div className="mb-4">
          <h3 className="text-h3 text-text-primary mb-2">Weekly Market Summary</h3>
          <p className="text-caption">Key insights from this week's trading</p>
        </div>
        <div className="prose prose-sm max-w-none">
          <p className="text-body text-text-primary mb-4">
            <strong>Bullish momentum continues:</strong> Major indices posted strong gains this week, 
            with technology leading the charge. The S&P 500 broke through key resistance levels, 
            while NASDAQ showed particular strength in AI and semiconductor stocks.
          </p>
          <p className="text-body text-text-primary mb-4">
            <strong>Pattern activity:</strong> Our scanners identified 23 new bullish patterns this week, 
            including several high-confidence double bottoms in large-cap tech stocks. Success rate 
            for patterns identified in the past 30 days remains strong at 84%.
          </p>
          <p className="text-body text-text-primary">
            <strong>Looking ahead:</strong> Next week's FOMC meeting will be crucial for maintaining 
            current momentum. Watch for potential profit-taking ahead of the announcement.
          </p>
        </div>
      </Card>

      {/* Market Alerts */}
      <Alert variant="success" title="Market Opportunity">
        15 high-confidence patterns detected in the last 24 hours. Technology sector showing 
        particularly strong setup formation.
      </Alert>
    </div>
  )
}

export default MarketOverview