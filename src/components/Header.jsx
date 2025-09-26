import React from 'react'
import { Menu, Bell, User } from 'lucide-react'
import Button from './ui/Button'

function Header({ user, onMenuClick }) {
  return (
    <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Button
              variant="icon"
              onClick={onMenuClick}
              className="lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </Button>
            
            <div className="flex items-center ml-4 lg:ml-0">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">PP</span>
              </div>
              <h1 className="ml-3 text-h3 text-text-primary">PatternPulse</h1>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-danger rounded-full"></span>
            </Button>
            
            <div className="flex items-center space-x-3">
              <div className="hidden sm:block text-right">
                <div className="text-sm font-medium text-text-primary">{user.email}</div>
                <div className="text-xs text-text-secondary">{user.subscriptionTier} Plan</div>
              </div>
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header