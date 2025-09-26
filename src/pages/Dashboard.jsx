import React from 'react'
import Card from '../components/ui/Card'
import Chart from '../components/ui/Chart'
import Button from '../components/ui/Button'
import Alert from '../components/ui/Alert'
import { TrendingUp, TrendingDown, Activity, Target } from 'lucide-react'

// Mock data for demonstrations
const performanceData = [
  { name: 'Jan', value: 65 },
  { name: 'Feb', value: 78 },
  { name: 'Mar', value: 82 },
  { name: 'Apr', value: 75 },
  { name: 'May', value: 89 },
  { name: 'Jun', value: 95 },
]

const recentScans = [
  { pattern: 'Double Bottom', asset: 'AAPL', confidence: 85, timestamp: '2 hours ago' },
  { pattern: 'Ascending Triangle', asset: 'MSFT', confidence: 92, timestamp: '4 hours ago' },
  { pattern: 'Head & Shoulders', asset: 'GOOGL', confidence: 78, timestamp: '6 hours ago' },
]

function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-h1 text-text-primary mb-2">Welcome to PatternPulse</h1>
        <p className="text-body text-text-secondary">
          Monitor market patterns and get actionable trading insights powered by AI.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-primary bg-opacity-10 rounded-lg">
              <Activity className="h-6 w-6 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-caption">Active Scans</p>
              <p className="text-2xl font-semibold text-text-primary">24</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-success bg-opacity-10 rounded-lg">
              <TrendingUp className="h-6 w-6 text-success" />
            </div>
            <div className="ml-4">
              <p className="text-caption">Patterns Found</p>
              <p className="text-2xl font-semibold text-text-primary">156</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-accent bg-opacity-10 rounded-lg">
              <Target className="h-6 w-6 text-accent" />
            </div>
            <div className="ml-4">
              <p className="text-caption">Win Rate</p>
              <p className="text-2xl font-semibold text-text-primary">78%</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-warning bg-opacity-10 rounded-lg">
              <TrendingDown className="h-6 w-6 text-warning" />
            </div>
            <div className="ml-4">
              <p className="text-caption">Active Alerts</p>
              <p className="text-2xl font-semibold text-text-primary">8</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="mb-4">
            <h3 className="text-h3 text-text-primary mb-2">Pattern Performance</h3>
            <p className="text-caption">Monthly win rate percentage</p>
          </div>
          <Chart 
            data={performanceData}
            dataKey="value"
            color="#3b82f6"
            height={250}
          />
        </Card>

        <Card>
          <div className="mb-4">
            <h3 className="text-h3 text-text-primary mb-2">Recent Pattern Scans</h3>
            <p className="text-caption">Latest identified patterns</p>
          </div>
          <div className="space-y-3">
            {recentScans.map((scan, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-text-primary">{scan.pattern}</span>
                    <span className="text-sm text-text-secondary">• {scan.asset}</span>
                  </div>
                  <p className="text-caption mt-1">{scan.timestamp}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    scan.confidence >= 90 ? 'bg-success bg-opacity-10 text-success' :
                    scan.confidence >= 80 ? 'bg-warning bg-opacity-10 text-warning' :
                    'bg-gray-100 text-text-secondary'
                  }`}>
                    {scan.confidence}% confidence
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="mb-4 sm:mb-0">
            <h3 className="text-h3 text-text-primary mb-1">Quick Actions</h3>
            <p className="text-caption">Start scanning or configure alerts</p>
          </div>
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <Button variant="primary">
              Start New Scan
            </Button>
            <Button variant="outline">
              Create Alert
            </Button>
          </div>
        </div>
      </Card>

      {/* Market Alert */}
      <Alert variant="info" title="Market Update">
        Strong bullish momentum detected in tech sector. 15 new patterns identified in the last 4 hours.
      </Alert>
    </div>
  )
}

export default Dashboard