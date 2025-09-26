import React, { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Table from '../components/ui/Table'
import Alert from '../components/ui/Alert'
import { Search, Settings, Play, Pause } from 'lucide-react'

const patternTypes = [
  'Double Bottom',
  'Double Top', 
  'Ascending Triangle',
  'Descending Triangle',
  'Head and Shoulders',
  'Inverse Head and Shoulders',
  'Bull Flag',
  'Bear Flag',
  'Cup and Handle'
]

const markets = [
  'Nasdaq 100',
  'S&P 500',
  'Dow Jones',
  'Russell 2000',
  'Bitcoin',
  'Ethereum',
  'Forex Majors'
]

const mockResults = [
  ['AAPL', 'Double Bottom', '85%', '$150.25', '2h ago', 'Active'],
  ['MSFT', 'Ascending Triangle', '92%', '$310.50', '1h ago', 'Active'],
  ['GOOGL', 'Head & Shoulders', '78%', '$2650.00', '3h ago', 'Completed'],
  ['TSLA', 'Bull Flag', '88%', '$245.75', '45m ago', 'Active'],
  ['NVDA', 'Cup and Handle', '91%', '$450.20', '30m ago', 'Active'],
]

function Scanner() {
  const [isScanning, setIsScanning] = useState(false)
  const [selectedPatterns, setSelectedPatterns] = useState(['Double Bottom', 'Ascending Triangle'])
  const [selectedMarkets, setSelectedMarkets] = useState(['Nasdaq 100', 'S&P 500'])
  const [confidenceThreshold, setConfidenceThreshold] = useState(80)

  const handleStartScan = () => {
    setIsScanning(true)
    // Simulate scan completion after 3 seconds
    setTimeout(() => setIsScanning(false), 3000)
  }

  const handlePatternToggle = (pattern) => {
    setSelectedPatterns(prev => 
      prev.includes(pattern) 
        ? prev.filter(p => p !== pattern)
        : [...prev, pattern]
    )
  }

  const handleMarketToggle = (market) => {
    setSelectedMarkets(prev => 
      prev.includes(market) 
        ? prev.filter(m => m !== market)
        : [...prev, market]
    )
  }

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-h1 text-text-primary mb-2">Pattern Scanner</h1>
        <p className="text-body text-text-secondary">
          Configure and run real-time scans for technical chart patterns across markets.
        </p>
      </div>

      {/* Scanner Configuration */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center mb-4">
            <Settings className="h-5 w-5 text-primary mr-2" />
            <h3 className="text-h3 text-text-primary">Pattern Selection</h3>
          </div>
          <div className="space-y-2">
            {patternTypes.map((pattern) => (
              <label key={pattern} className="flex items-center">
                <input
                  type="checkbox"
                  checked={selectedPatterns.includes(pattern)}
                  onChange={() => handlePatternToggle(pattern)}
                  className="mr-3 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="text-sm text-text-primary">{pattern}</span>
              </label>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center mb-4">
            <Search className="h-5 w-5 text-primary mr-2" />
            <h3 className="text-h3 text-text-primary">Markets</h3>
          </div>
          <div className="space-y-2">
            {markets.map((market) => (
              <label key={market} className="flex items-center">
                <input
                  type="checkbox"
                  checked={selectedMarkets.includes(market)}
                  onChange={() => handleMarketToggle(market)}
                  className="mr-3 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="text-sm text-text-primary">{market}</span>
              </label>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-h3 text-text-primary mb-4">Parameters</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Confidence Threshold: {confidenceThreshold}%
              </label>
              <input
                type="range"
                min="50"
                max="95"
                value={confidenceThreshold}
                onChange={(e) => setConfidenceThreshold(e.target.value)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Timeframe
              </label>
              <select className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                <option>1 Hour</option>
                <option>4 Hours</option>
                <option>1 Day</option>
                <option>1 Week</option>
              </select>
            </div>

            <Button
              onClick={handleStartScan}
              disabled={isScanning}
              className="w-full"
            >
              {isScanning ? (
                <>
                  <Pause className="mr-2 h-4 w-4" />
                  Scanning...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Start Scan
                </>
              )}
            </Button>
          </div>
        </Card>
      </div>

      {/* Scan Status */}
      {isScanning && (
        <Alert variant="info" title="Scan in Progress">
          Analyzing {selectedMarkets.length} markets for {selectedPatterns.length} pattern types...
        </Alert>
      )}

      {/* Results */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h3 className="text-h3 text-text-primary mb-1">Scan Results</h3>
            <p className="text-caption">Latest patterns identified by the scanner</p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-2">
            <Button variant="outline" size="sm">Export</Button>
            <Button variant="outline" size="sm">Refresh</Button>
          </div>
        </div>
        
        <Table
          headers={['Asset', 'Pattern', 'Confidence', 'Price', 'Time', 'Status']}
          data={mockResults}
        />
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary mb-1">24</div>
            <div className="text-caption">Patterns Found</div>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <div className="text-2xl font-bold text-success mb-1">18</div>
            <div className="text-caption">Active Signals</div>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent mb-1">87%</div>
            <div className="text-caption">Avg Confidence</div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Scanner