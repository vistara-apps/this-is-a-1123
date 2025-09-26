import React, { useState } from 'react'
import Card from '../components/ui/Card'
import Chart from '../components/ui/Chart'
import Button from '../components/ui/Button'
import Table from '../components/ui/Table'
import { BarChart3, TrendingUp, Target, Clock } from 'lucide-react'

const performanceData = [
  { name: 'Double Bottom', winRate: 82, trades: 45, profit: 15.2 },
  { name: 'Ascending Triangle', winRate: 78, trades: 38, profit: 12.8 },
  { name: 'Head & Shoulders', winRate: 85, trades: 32, profit: 18.5 },
  { name: 'Bull Flag', winRate: 76, trades: 29, profit: 11.3 },
  { name: 'Cup & Handle', winRate: 88, trades: 22, profit: 21.7 },
]

const monthlyData = [
  { name: 'Jan', winRate: 75, profitFactor: 1.8 },
  { name: 'Feb', winRate: 82, profitFactor: 2.1 },
  { name: 'Mar', winRate: 78, profitFactor: 1.9 },
  { name: 'Apr', winRate: 85, profitFactor: 2.3 },
  { name: 'May', winRate: 79, profitFactor: 2.0 },
  { name: 'Jun', winRate: 88, profitFactor: 2.5 },
]

const detailedResults = [
  ['Double Bottom', 'AAPL', '82%', '1.85', '3.2 days', 'Q2 2024'],
  ['Ascending Triangle', 'MSFT', '78%', '1.92', '5.1 days', 'Q2 2024'],
  ['Head & Shoulders', 'GOOGL', '85%', '2.15', '2.8 days', 'Q2 2024'],
  ['Bull Flag', 'TSLA', '76%', '1.73', '1.9 days', 'Q2 2024'],
  ['Cup & Handle', 'NVDA', '88%', '2.31', '6.2 days', 'Q2 2024'],
]

function Analytics() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('6M')
  const [selectedPattern, setSelectedPattern] = useState('All Patterns')

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-h1 text-text-primary mb-2">Pattern Analytics</h1>
        <p className="text-body text-text-secondary">
          Analyze historical performance and success rates of identified patterns.
        </p>
      </div>

      {/* Controls */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex flex-wrap gap-2">
            {['1M', '3M', '6M', '1Y', 'All'].map((period) => (
              <Button
                key={period}
                variant={selectedTimeframe === period ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedTimeframe(period)}
              >
                {period}
              </Button>
            ))}
          </div>
          <div className="flex items-center space-x-3">
            <select 
              className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              value={selectedPattern}
              onChange={(e) => setSelectedPattern(e.target.value)}
            >
              <option>All Patterns</option>
              <option>Double Bottom</option>
              <option>Ascending Triangle</option>
              <option>Head & Shoulders</option>
              <option>Bull Flag</option>
              <option>Cup & Handle</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-success bg-opacity-10 rounded-lg">
              <Target className="h-6 w-6 text-success" />
            </div>
            <div className="ml-4">
              <p className="text-caption">Overall Win Rate</p>
              <p className="text-2xl font-semibold text-text-primary">82%</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-primary bg-opacity-10 rounded-lg">
              <TrendingUp className="h-6 w-6 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-caption">Profit Factor</p>
              <p className="text-2xl font-semibold text-text-primary">2.15</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-accent bg-opacity-10 rounded-lg">
              <BarChart3 className="h-6 w-6 text-accent" />
            </div>
            <div className="ml-4">
              <p className="text-caption">Total Trades</p>
              <p className="text-2xl font-semibold text-text-primary">166</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-warning bg-opacity-10 rounded-lg">
              <Clock className="h-6 w-6 text-warning" />
            </div>
            <div className="ml-4">
              <p className="text-caption">Avg Duration</p>
              <p className="text-2xl font-semibold text-text-primary">3.8d</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="mb-4">
            <h3 className="text-h3 text-text-primary mb-2">Monthly Performance</h3>
            <p className="text-caption">Win rate and profit factor over time</p>
          </div>
          <Chart 
            data={monthlyData}
            dataKey="winRate"
            color="#10b981"
            height={250}
          />
        </Card>

        <Card>
          <div className="mb-4">
            <h3 className="text-h3 text-text-primary mb-2">Pattern Performance</h3>
            <p className="text-caption">Win rate by pattern type</p>
          </div>
          <Chart 
            data={performanceData}
            dataKey="winRate"
            xKey="name"
            type="bar"
            color="#3b82f6"
            height={250}
          />
        </Card>
      </div>

      {/* Pattern Comparison */}
      <Card>
        <div className="mb-6">
          <h3 className="text-h3 text-text-primary mb-2">Pattern Comparison</h3>
          <p className="text-caption">Detailed breakdown of pattern performance metrics</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-text-secondary">Pattern</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-secondary">Win Rate</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-secondary">Trades</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-text-secondary">Avg Profit %</th>
              </tr>
            </thead>
            <tbody>
              {performanceData.map((pattern, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium text-text-primary">{pattern.name}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      pattern.winRate >= 85 ? 'bg-success bg-opacity-10 text-success' :
                      pattern.winRate >= 80 ? 'bg-warning bg-opacity-10 text-warning' :
                      'bg-gray-100 text-text-secondary'
                    }`}>
                      {pattern.winRate}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-text-primary">{pattern.trades}</td>
                  <td className="py-3 px-4 text-sm font-medium text-success">+{pattern.profit}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Detailed Results */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h3 className="text-h3 text-text-primary mb-1">Detailed Backtest Results</h3>
            <p className="text-caption">Historical performance by asset and pattern</p>
          </div>
          <Button variant="outline" size="sm">
            Export Data
          </Button>
        </div>
        
        <Table
          headers={['Pattern', 'Asset', 'Win Rate', 'Profit Factor', 'Avg Duration', 'Period']}
          data={detailedResults}
        />
      </Card>
    </div>
  )
}

export default Analytics