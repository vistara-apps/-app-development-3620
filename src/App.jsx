import React, { useState, useEffect } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import IdeaGenerator from './components/IdeaGenerator'
import IdeaAnalysis from './components/IdeaAnalysis'
import { AppProvider } from './context/AppContext'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedIdea, setSelectedIdea] = useState(null)

  const handleViewChange = (view, idea = null) => {
    setCurrentView(view)
    if (idea) setSelectedIdea(idea)
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onNavigate={handleViewChange} />
      case 'generator':
        return <IdeaGenerator onNavigate={handleViewChange} />
      case 'analysis':
        return <IdeaAnalysis idea={selectedIdea} onNavigate={handleViewChange} />
      default:
        return <Dashboard onNavigate={handleViewChange} />
    }
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-dark-bg">
        <AppShell currentView={currentView} onNavigate={handleViewChange}>
          {renderCurrentView()}
        </AppShell>
      </div>
    </AppProvider>
  )
}

export default App