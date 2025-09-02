import React, { useState } from 'react'
import AppShell from './components/AppShell'
import GigDiscovery from './components/GigDiscovery'
import ProjectBoard from './components/ProjectBoard'
import Messages from './components/Messages'
import CreateGig from './components/CreateGig'
import CreateProject from './components/CreateProject'
import UserProfile from './components/UserProfile'

function App() {
  const [activeTab, setActiveTab] = useState('gigs')
  const [showCreateGig, setShowCreateGig] = useState(false)
  const [showCreateProject, setShowCreateProject] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  const renderContent = () => {
    switch (activeTab) {
      case 'gigs':
        return <GigDiscovery onCreateGig={() => setShowCreateGig(true)} />
      case 'projects':
        return <ProjectBoard onCreateProject={() => setShowCreateProject(true)} />
      case 'messages':
        return <Messages />
      default:
        return <GigDiscovery onCreateGig={() => setShowCreateGig(true)} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-800 to-blue-700">
      <AppShell 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onShowProfile={() => setShowProfile(true)}
      >
        {renderContent()}
      </AppShell>

      {showCreateGig && (
        <CreateGig onClose={() => setShowCreateGig(false)} />
      )}

      {showCreateProject && (
        <CreateProject onClose={() => setShowCreateProject(false)} />
      )}

      {showProfile && (
        <UserProfile onClose={() => setShowProfile(false)} />
      )}
    </div>
  )
}

export default App