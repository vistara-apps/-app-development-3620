import React, { useState, useEffect } from 'react'
import { ArrowLeft, TrendingUp, Users, DollarSign, AlertTriangle, CheckCircle, Target } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from 'recharts'

const IdeaAnalysis = ({ idea, onNavigate }) => {
  const [activeTab, setActiveTab] = useState('overview')

  if (!idea) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <p className="text-gray-400 mb-4">No idea selected for analysis</p>
        <button onClick={() => onNavigate('generator')} className="btn-primary">
          Generate Ideas
        </button>
      </div>
    )
  }

  // Mock data for analysis
  const marketSizeData = [
    { name: 'TAM', value: 50000, color: '#3B82F6' },
    { name: 'SAM', value: 15000, color: '#10B981' },
    { name: 'SOM', value: 2500, color: '#F59E0B' },
  ]

  const competitorData = [
    { name: 'Direct', count: 8, strength: 75 },
    { name: 'Indirect', count: 23, strength: 45 },
    { name: 'Substitute', count: 12, strength: 60 },
  ]

  const trendData = [
    { month: 'Jan', interest: 65, funding: 12 },
    { month: 'Feb', interest: 68, funding: 15 },
    { month: 'Mar', interest: 72, funding: 18 },
    { month: 'Apr', interest: 78, funding: 22 },
    { month: 'May', interest: 82, funding: 28 },
    { month: 'Jun', interest: 85, funding: 31 },
  ]

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Target },
    { id: 'market', name: 'Market Size', icon: TrendingUp },
    { id: 'competitors', name: 'Competitors', icon: Users },
    { id: 'trends', name: 'Trends', icon: TrendingUp },
  ]

  const renderOverview = () => (
    <div className="space-y-8">
      {/* Idea Summary */}
      <div className="card">
        <h3 className="text-2xl font-bold text-white mb-4">{idea.title}</h3>
        <p className="text-gray-300 text-lg mb-6">{idea.description}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-dark-surface-hover rounded-lg">
            <DollarSign className="w-8 h-8 text-green-400 mx-auto mb-2" />
            <p className="text-sm text-gray-400">Revenue Potential</p>
            <p className="text-xl font-bold text-green-400">{idea.revenuePotential}</p>
          </div>
          <div className="text-center p-4 bg-dark-surface-hover rounded-lg">
            <TrendingUp className="w-8 h-8 text-blue-400 mx-auto mb-2" />
            <p className="text-sm text-gray-400">Market Size</p>
            <p className="text-xl font-bold text-blue-400">{idea.marketSize}</p>
          </div>
          <div className="text-center p-4 bg-dark-surface-hover rounded-lg">
            <Users className="w-8 h-8 text-purple-400 mx-auto mb-2" />
            <p className="text-sm text-gray-400">Competition</p>
            <p className="text-xl font-bold text-purple-400">{idea.difficulty}</p>
          </div>
        </div>
      </div>

      {/* Pros and Cons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
            <CheckCircle className="w-5 h-5 text-green-400 mr-2" />
            Strengths
          </h4>
          <ul className="space-y-2">
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
              <span className="text-gray-300">Large addressable market with growing demand</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
              <span className="text-gray-300">Technology trends support market timing</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
              <span className="text-gray-300">Clear value proposition for target users</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
              <span className="text-gray-300">Scalable business model potential</span>
            </li>
          </ul>
        </div>

        <div className="card">
          <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
            <AlertTriangle className="w-5 h-5 text-yellow-400 mr-2" />
            Challenges
          </h4>
          <ul className="space-y-2">
            <li className="flex items-start">
              <AlertTriangle className="w-4 h-4 text-yellow-400 mr-2 mt-0.5 flex-shrink-0" />
              <span className="text-gray-300">Competitive market with established players</span>
            </li>
            <li className="flex items-start">
              <AlertTriangle className="w-4 h-4 text-yellow-400 mr-2 mt-0.5 flex-shrink-0" />
              <span className="text-gray-300">Requires significant initial investment</span>
            </li>
            <li className="flex items-start">
              <AlertTriangle className="w-4 h-4 text-yellow-400 mr-2 mt-0.5 flex-shrink-0" />
              <span className="text-gray-300">Customer acquisition may be challenging</span>
            </li>
            <li className="flex items-start">
              <AlertTriangle className="w-4 h-4 text-yellow-400 mr-2 mt-0.5 flex-shrink-0" />
              <span className="text-gray-300">Regulatory compliance requirements</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="card">
        <h4 className="text-lg font-semibold text-white mb-6">Key Business Metrics</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">6-12</p>
            <p className="text-sm text-gray-400">Months to Launch</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-green-400">$50K</p>
            <p className="text-sm text-gray-400">Initial Investment</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-400">15%</p>
            <p className="text-sm text-gray-400">Market Share Target</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-purple-400">85%</p>
            <p className="text-sm text-gray-400">Success Probability</p>
          </div>
        </div>
      </div>
    </div>
  )

  const renderMarketSize = () => (
    <div className="space-y-8">
      <div className="card">
        <h3 className="text-xl font-semibold text-white mb-6">Market Size Analysis</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={marketSizeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {marketSizeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `$${value}M`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-dark-surface-hover rounded-lg">
              <h4 className="font-semibold text-white mb-2">Total Addressable Market (TAM)</h4>
              <p className="text-2xl font-bold text-blue-400">$50.0B</p>
              <p className="text-sm text-gray-400">Global market size for this category</p>
            </div>
            <div className="p-4 bg-dark-surface-hover rounded-lg">
              <h4 className="font-semibold text-white mb-2">Serviceable Available Market (SAM)</h4>
              <p className="text-2xl font-bold text-green-400">$15.0B</p>
              <p className="text-sm text-gray-400">Realistic addressable portion</p>
            </div>
            <div className="p-4 bg-dark-surface-hover rounded-lg">
              <h4 className="font-semibold text-white mb-2">Serviceable Obtainable Market (SOM)</h4>
              <p className="text-2xl font-bold text-yellow-400">$2.5B</p>
              <p className="text-sm text-gray-400">Achievable market share</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderCompetitors = () => (
    <div className="space-y-8">
      <div className="card">
        <h3 className="text-xl font-semibold text-white mb-6">Competitive Landscape</h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={competitorData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-dark-surface-hover rounded-lg">
              <h4 className="font-semibold text-white mb-2">Direct Competitors</h4>
              <p className="text-gray-300 mb-2">Companies offering similar solutions</p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-400">CompanyX</span>
                  <span className="text-sm text-red-400">High threat</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-400">StartupY</span>
                  <span className="text-sm text-yellow-400">Medium threat</span>
                </div>
              </div>
            </div>
            <div className="p-4 bg-dark-surface-hover rounded-lg">
              <h4 className="font-semibold text-white mb-2">Market Gap</h4>
              <p className="text-gray-300">Opportunity exists in the mid-market segment for specialized solutions</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderTrends = () => (
    <div className="space-y-8">
      <div className="card">
        <h3 className="text-xl font-semibold text-white mb-6">Market Trends & Interest</h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="month" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151',
                borderRadius: '8px'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="interest" 
              stroke="#3B82F6" 
              strokeWidth={3}
              name="Market Interest"
              dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="funding" 
              stroke="#10B981" 
              strokeWidth={3}
              name="Funding Activity"
              dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h4 className="text-lg font-semibold text-white mb-4">Emerging Trends</h4>
          <ul className="space-y-3">
            <li className="flex items-center">
              <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
              <span className="text-gray-300">AI integration becoming standard</span>
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
              <span className="text-gray-300">Remote-first business models</span>
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
              <span className="text-gray-300">Sustainability focus increasing</span>
            </li>
            <li className="flex items-center">
              <div className="w-2 h-2 bg-purple-400 rounded-full mr-3"></div>
              <span className="text-gray-300">Mobile-first user experience</span>
            </li>
          </ul>
        </div>

        <div className="card">
          <h4 className="text-lg font-semibold text-white mb-4">Investment Climate</h4>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-gray-400">Funding Availability</span>
                <span className="text-sm text-green-400">High</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-green-400 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-gray-400">Investor Interest</span>
                <span className="text-sm text-blue-400">Medium-High</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-blue-400 h-2 rounded-full" style={{ width: '75%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-gray-400">Market Timing</span>
                <span className="text-sm text-green-400">Excellent</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-green-400 h-2 rounded-full" style={{ width: '90%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverview()
      case 'market':
        return renderMarketSize()
      case 'competitors':
        return renderCompetitors()
      case 'trends':
        return renderTrends()
      default:
        return renderOverview()
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => onNavigate('dashboard')}
          className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Dashboard</span>
        </button>
        
        <div className="flex items-center space-x-2">
          {idea.tags?.map((tag, index) => (
            <span key={index} className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-700">
        <nav className="flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center space-x-2 py-3 border-b-2 font-medium text-sm transition-colors
                  ${activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-400 hover:text-gray-300'
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            )
          })}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {renderTabContent()}
      </div>
    </div>
  )
}

export default IdeaAnalysis