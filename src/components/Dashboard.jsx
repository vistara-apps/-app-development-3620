import React from 'react'
import { Lightbulb, TrendingUp, Users, DollarSign, ArrowRight, Sparkles } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { useApp } from '../context/AppContext'

const Dashboard = ({ onNavigate }) => {
  const { generatedIdeas } = useApp()

  const statsData = [
    { name: 'Jan', ideas: 4, revenue: 2400 },
    { name: 'Feb', ideas: 8, revenue: 1398 },
    { name: 'Mar', ideas: 12, revenue: 9800 },
    { name: 'Apr', ideas: 15, revenue: 3908 },
    { name: 'May', ideas: 18, revenue: 4800 },
    { name: 'Jun', ideas: 22, revenue: 3800 },
  ]

  const trendingTopics = [
    { topic: 'AI-powered SaaS', growth: '+45%', color: 'text-green-400' },
    { topic: 'Sustainable Tech', growth: '+32%', color: 'text-green-400' },
    { topic: 'Remote Work Tools', growth: '+28%', color: 'text-green-400' },
    { topic: 'Health Tech', growth: '+15%', color: 'text-yellow-400' },
  ]

  const recentIdeas = generatedIdeas.slice(0, 3)

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-5xl font-bold text-white mb-4">
          Ignite Your Next <span className="text-primary">Venture</span>
        </h1>
        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Leverage AI-driven insights to discover breakthrough startup ideas and validate their market potential
        </p>
        <button 
          onClick={() => onNavigate('generator')}
          className="btn-primary text-lg px-8 py-4 inline-flex items-center space-x-2"
        >
          <Sparkles className="w-5 h-5" />
          <span>Generate Ideas</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-gray-400 text-sm">Ideas Generated</p>
              <p className="text-2xl font-bold text-white">{generatedIdeas.length || 24}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-gray-400 text-sm">Market Size</p>
              <p className="text-2xl font-bold text-white">$2.1B</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-gray-400 text-sm">Competitors</p>
              <p className="text-2xl font-bold text-white">156</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <div className="ml-4">
              <p className="text-gray-400 text-sm">Avg. Revenue</p>
              <p className="text-2xl font-bold text-white">$4.8K</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h3 className="text-xl font-semibold text-white mb-6">Idea Generation Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={statsData}>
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
              <Line 
                type="monotone" 
                dataKey="ideas" 
                stroke="#3B82F6" 
                strokeWidth={3}
                dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="text-xl font-semibold text-white mb-6">Market Potential</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statsData}>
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
              <Bar dataKey="revenue" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Ideas & Trending Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white">Recent Ideas</h3>
            <button 
              onClick={() => onNavigate('generator')}
              className="text-primary hover:text-blue-400 text-sm font-medium flex items-center space-x-1"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-4">
            {recentIdeas.length > 0 ? (
              recentIdeas.map((idea, index) => (
                <div key={idea.ideaId} className="p-4 bg-dark-surface-hover rounded-lg border border-gray-700">
                  <h4 className="font-medium text-white mb-2">{idea.title}</h4>
                  <p className="text-sm text-gray-400 mb-3">{idea.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                      {idea.industry}
                    </span>
                    <button 
                      onClick={() => onNavigate('analysis', idea)}
                      className="text-xs text-primary hover:text-blue-400"
                    >
                      View Analysis
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Lightbulb className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400 mb-4">No ideas generated yet</p>
                <button 
                  onClick={() => onNavigate('generator')}
                  className="btn-primary"
                >
                  Generate Your First Idea
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-semibold text-white mb-6">Trending Topics</h3>
          <div className="space-y-4">
            {trendingTopics.map((trend, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-dark-surface-hover rounded-lg">
                <div>
                  <h4 className="font-medium text-white">{trend.topic}</h4>
                  <p className="text-sm text-gray-400">Growing market opportunity</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-medium ${trend.color}`}>{trend.growth}</p>
                  <p className="text-xs text-gray-400">This month</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 text-primary hover:text-blue-400 text-sm font-medium py-2 border border-gray-700 rounded-lg hover:bg-dark-surface-hover transition-colors">
            Explore All Trends
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard