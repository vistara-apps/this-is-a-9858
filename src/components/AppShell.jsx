import React from 'react'
import { Search, MessageCircle, Briefcase, Grid3x3, User, Bell } from 'lucide-react'
import Avatar from './Avatar'
import Button from './Button'

export default function AppShell({ children, activeTab, setActiveTab, onShowProfile }) {
  return (
    <div className="max-w-sm mx-auto min-h-screen bg-gradient-to-br from-indigo-900/20 via-purple-800/20 to-blue-700/20">
      {/* Header */}
      <div className="glass px-4 py-6 border-b border-white/10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Gigs Local</h1>
            <p className="text-white/70 text-sm font-light">Your neighborhood marketplace</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="p-2">
              <Bell className="w-4 h-4" />
            </Button>
            <Avatar 
              src="/api/placeholder/32/32" 
              alt="Profile" 
              onClick={onShowProfile}
              className="cursor-pointer"
            />
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-4 h-4" />
          <input
            type="text"
            placeholder="Search gigs or projects..."
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex bg-white/5 border-b border-white/10">
        <button
          onClick={() => setActiveTab('gigs')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'gigs'
              ? 'text-white bg-white/10 border-b-2 border-primary'
              : 'text-white/70 hover:text-white hover:bg-white/5'
          }`}
        >
          <Briefcase className="w-4 h-4" />
          Gigs
        </button>
        <button
          onClick={() => setActiveTab('projects')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'projects'
              ? 'text-white bg-white/10 border-b-2 border-primary'
              : 'text-white/70 hover:text-white hover:bg-white/5'
          }`}
        >
          <Grid3x3 className="w-4 h-4" />
          Projects
        </button>
        <button
          onClick={() => setActiveTab('messages')}
          className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === 'messages'
              ? 'text-white bg-white/10 border-b-2 border-primary'
              : 'text-white/70 hover:text-white hover:bg-white/5'
          }`}
        >
          <MessageCircle className="w-4 h-4" />
          Messages
        </button>
      </div>

      {/* Content */}
      <div className="flex-1">
        {children}
      </div>
    </div>
  )
}