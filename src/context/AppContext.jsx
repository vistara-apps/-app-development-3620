import React, { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: 'user-1',
    email: 'user@example.com',
    subscriptionTier: 'free',
    createdAt: new Date().toISOString()
  })

  const [generatedIdeas, setGeneratedIdeas] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const addGeneratedIdea = (idea) => {
    const newIdea = {
      ideaId: `idea-${Date.now()}`,
      userId: user.userId,
      createdAt: new Date().toISOString(),
      ...idea
    }
    setGeneratedIdeas(prev => [newIdea, ...prev])
    return newIdea
  }

  const value = {
    user,
    setUser,
    generatedIdeas,
    setGeneratedIdeas,
    addGeneratedIdea,
    isLoading,
    setIsLoading
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}