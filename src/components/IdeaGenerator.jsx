import React, { useState } from 'react'
import { Sparkles, Loader2, ArrowRight, Brain, Target, Zap } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { generateIdea } from '../services/aiService'

const IdeaGenerator = ({ onNavigate }) => {
  const { addGeneratedIdea, isLoading, setIsLoading } = useApp()
  const [formData, setFormData] = useState({
    interests: '',
    industry: '',
    problemStatement: '',
    targetAudience: ''
  })
  const [generatedIdeas, setGeneratedIdeas] = useState([])

  const industries = [
    'Technology', 'Healthcare', 'Finance', 'Education', 'E-commerce',
    'Entertainment', 'Food & Beverage', 'Transportation', 'Real Estate', 'Environmental'
  ]

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleGenerate = async () => {
    if (!formData.interests.trim()) {
      alert('Please enter your interests or keywords')
      return
    }

    setIsLoading(true)
    try {
      // Generate 3 ideas at once
      const ideas = await generateIdea(formData)
      setGeneratedIdeas(ideas)
    } catch (error) {
      console.error('Error generating ideas:', error)
      alert('Failed to generate ideas. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSaveIdea = (idea) => {
    const savedIdea = addGeneratedIdea(idea)
    onNavigate('analysis', savedIdea)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">AI Idea Generator</h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Describe your interests and let our AI generate innovative startup ideas tailored to current market trends
        </p>
      </div>

      {/* Form */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              <Brain className="w-4 h-4 inline mr-2" />
              Interests & Keywords *
            </label>
            <textarea
              name="interests"
              value={formData.interests}
              onChange={handleInputChange}
              placeholder="e.g., artificial intelligence, sustainability, mobile apps..."
              className="input-field h-32 resize-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              <Target className="w-4 h-4 inline mr-2" />
              Target Industry
            </label>
            <select
              name="industry"
              value={formData.industry}
              onChange={handleInputChange}
              className="input-field"
            >
              <option value="">Select an industry (optional)</option>
              {industries.map(industry => (
                <option key={industry} value={industry}>{industry}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              <Zap className="w-4 h-4 inline mr-2" />
              Problem Statement
            </label>
            <textarea
              name="problemStatement"
              value={formData.problemStatement}
              onChange={handleInputChange}
              placeholder="What problem would you like to solve?"
              className="input-field h-32 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Target Audience
            </label>
            <input
              type="text"
              name="targetAudience"
              value={formData.targetAudience}
              onChange={handleInputChange}
              placeholder="e.g., small businesses, millennials, developers..."
              className="input-field"
            />
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={handleGenerate}
            disabled={isLoading || !formData.interests.trim()}
            className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Generating Ideas...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generate Ideas</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Ideas */}
      {generatedIdeas.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white text-center">Generated Ideas</h2>
          <div className="grid grid-cols-1 gap-6">
            {generatedIdeas.map((idea, index) => (
              <div key={index} className="card hover:bg-dark-surface-hover transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-3">{idea.title}</h3>
                    <p className="text-gray-300 mb-4">{idea.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                      <div>
                        <h4 className="text-sm font-medium text-gray-400 mb-1">Market Size</h4>
                        <p className="text-green-400 font-semibold">{idea.marketSize}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-400 mb-1">Difficulty</h4>
                        <p className="text-yellow-400 font-semibold">{idea.difficulty}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-gray-400 mb-1">Time to Market</h4>
                        <p className="text-blue-400 font-semibold">{idea.timeToMarket}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {idea.tags?.map((tag, tagIndex) => (
                        <span key={tagIndex} className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-gray-700">
                  <div className="text-sm text-gray-400">
                    Revenue Potential: <span className="text-green-400 font-semibold">{idea.revenuePotential}</span>
                  </div>
                  <button
                    onClick={() => handleSaveIdea(idea)}
                    className="btn-primary inline-flex items-center space-x-2"
                  >
                    <span>Analyze Idea</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="card bg-gradient-to-r from-primary/10 to-purple-500/10 border-primary/20">
        <h3 className="text-lg font-semibold text-white mb-4">💡 Tips for Better Ideas</h3>
        <ul className="space-y-2 text-gray-300">
          <li>• Be specific about your interests and expertise areas</li>
          <li>• Include current trends or technologies you're excited about</li>
          <li>• Think about problems you've personally experienced</li>
          <li>• Consider underserved markets or demographics</li>
        </ul>
      </div>
    </div>
  )
}

export default IdeaGenerator