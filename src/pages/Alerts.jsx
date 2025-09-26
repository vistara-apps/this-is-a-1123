import React, { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Table from '../components/ui/Table'
import Alert from '../components/ui/Alert'
import { Plus, Bell, Settings, Trash2 } from 'lucide-react'

const activeAlerts = [
  ['AAPL Double Bottom', 'Email', 'Active', 'Confidence > 85%', '2024-06-15'],
  ['MSFT Ascending Triangle', 'In-app', 'Active', 'Volume > 1.5x avg', '2024-06-14'],
  ['TSLA Bull Flag', 'Email', 'Paused', 'RSI < 30', '2024-06-13'],
  ['GOOGL Head & Shoulders', 'Email', 'Active', 'Breakout confirmed', '2024-06-12'],
]

const alertHistory = [
  ['NVDA Cup & Handle', 'Triggered', '2024-06-15 14:30', '92% confidence'],
  ['AAPL Double Bottom', 'Triggered', '2024-06-15 09:15', '87% confidence'],
  ['BTC Ascending Triangle', 'Triggered', '2024-06-14 16:45', '89% confidence'],
]

function Alerts() {
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newAlert, setNewAlert] = useState({
    name: '',
    pattern: '',
    asset: '',
    criteria: '',
    notification: 'email'
  })

  const handleCreateAlert = () => {
    // Simulate alert creation
    setShowCreateModal(false)
    setNewAlert({
      name: '',
      pattern: '',
      asset: '',
      criteria: '',
      notification: 'email'
    })
  }

  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h1 className="text-h1 text-text-primary mb-2">Trading Alerts</h1>
        <p className="text-body text-text-secondary">
          Create custom alerts for pattern signals and market conditions.
        </p>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-primary bg-opacity-10 rounded-lg">
              <Bell className="h-6 w-6 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-caption">Active Alerts</p>
              <p className="text-2xl font-semibold text-text-primary">8</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-success bg-opacity-10 rounded-lg">
              <Settings className="h-6 w-6 text-success" />
            </div>
            <div className="ml-4">
              <p className="text-caption">Triggered Today</p>
              <p className="text-2xl font-semibold text-text-primary">3</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-accent bg-opacity-10 rounded-lg">
              <Plus className="h-6 w-6 text-accent" />
            </div>
            <div className="ml-4">
              <p className="text-caption">Success Rate</p>
              <p className="text-2xl font-semibold text-text-primary">84%</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="mb-4 sm:mb-0">
            <h3 className="text-h3 text-text-primary mb-1">Alert Management</h3>
            <p className="text-caption">Create and manage your trading alerts</p>
          </div>
          <Button onClick={() => setShowCreateModal(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Create New Alert
          </Button>
        </div>
      </Card>

      {/* Active Alerts */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h3 className="text-h3 text-text-primary mb-1">Active Alerts</h3>
            <p className="text-caption">Currently monitoring these conditions</p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-2">
            <Button variant="outline" size="sm">Pause All</Button>
            <Button variant="outline" size="sm">Export</Button>
          </div>
        </div>
        
        <Table
          headers={['Alert Name', 'Type', 'Status', 'Conditions', 'Created']}
          data={activeAlerts}
        />
      </Card>

      {/* Alert History */}
      <Card>
        <div className="mb-6">
          <h3 className="text-h3 text-text-primary mb-1">Recent Triggers</h3>
          <p className="text-caption">Latest alerts that have been triggered</p>
        </div>
        
        <Table
          headers={['Alert', 'Status', 'Triggered', 'Details']}
          data={alertHistory}
        />
      </Card>

      {/* Create Alert Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-h3 text-text-primary">Create New Alert</h3>
              <Button 
                variant="icon" 
                onClick={() => setShowCreateModal(false)}
              >
                ×
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Alert Name
                </label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="e.g., AAPL Double Bottom Alert"
                  value={newAlert.name}
                  onChange={(e) => setNewAlert({...newAlert, name: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Pattern Type
                </label>
                <select 
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  value={newAlert.pattern}
                  onChange={(e) => setNewAlert({...newAlert, pattern: e.target.value})}
                >
                  <option value="">Select Pattern</option>
                  <option value="double-bottom">Double Bottom</option>
                  <option value="ascending-triangle">Ascending Triangle</option>
                  <option value="head-shoulders">Head & Shoulders</option>
                  <option value="bull-flag">Bull Flag</option>
                  <option value="cup-handle">Cup & Handle</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Asset
                </label>
                <input
                  type="text"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="e.g., AAPL, MSFT, or leave blank for any"
                  value={newAlert.asset}
                  onChange={(e) => setNewAlert({...newAlert, asset: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Additional Criteria
                </label>
                <textarea
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  rows="3"
                  placeholder="e.g., Confidence > 85%, Volume > 1.5x average"
                  value={newAlert.criteria}
                  onChange={(e) => setNewAlert({...newAlert, criteria: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Notification Method
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="notification"
                      value="email"
                      checked={newAlert.notification === 'email'}
                      onChange={(e) => setNewAlert({...newAlert, notification: e.target.value})}
                      className="mr-3"
                    />
                    <span className="text-sm">Email</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="notification"
                      value="in-app"
                      checked={newAlert.notification === 'in-app'}
                      onChange={(e) => setNewAlert({...newAlert, notification: e.target.value})}
                      className="mr-3"
                    />
                    <span className="text-sm">In-app notification</span>
                  </label>
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <Button onClick={handleCreateAlert} className="flex-1">
                  Create Alert
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Tips */}
      <Alert variant="info" title="Pro Tip">
        Combine multiple criteria for more precise alerts. For example, set confidence thresholds with volume confirmation to reduce false signals.
      </Alert>
    </div>
  )
}

export default Alerts