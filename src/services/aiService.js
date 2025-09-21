import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const generateIdea = async (formData) => {
  try {
    const prompt = `
    Generate 3 innovative startup ideas based on the following criteria:
    - Interests/Keywords: ${formData.interests}
    ${formData.industry ? `- Industry: ${formData.industry}` : ''}
    ${formData.problemStatement ? `- Problem to solve: ${formData.problemStatement}` : ''}
    ${formData.targetAudience ? `- Target audience: ${formData.targetAudience}` : ''}

    For each idea, provide:
    1. A catchy title (2-5 words)
    2. A compelling description (2-3 sentences)
    3. Market size estimate (Small/Medium/Large/Huge)
    4. Difficulty level (Low/Medium/High)
    5. Time to market (3-6 months/6-12 months/1-2 years)
    6. Revenue potential (Low/Medium/High/Very High)
    7. 3-5 relevant tags
    8. Target industry

    Format as valid JSON array with these exact field names:
    [
      {
        "title": "...",
        "description": "...",
        "marketSize": "...",
        "difficulty": "...",
        "timeToMarket": "...",
        "revenuePotential": "...",
        "tags": ["...", "...", "..."],
        "industry": "..."
      }
    ]

    Ensure ideas are realistic, innovative, and aligned with current market trends.
    `

    // For demo purposes, if no API key is provided, return mock data
    if (!import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'demo-key') {
      return getMockIdeas(formData)
    }

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert startup advisor and market analyst. Generate innovative, realistic startup ideas with detailed market insights.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 2000
    })

    const response = completion.choices[0].message.content
    const cleanResponse = response.replace(/```json\n?|\n?```/g, '').trim()
    
    try {
      const ideas = JSON.parse(cleanResponse)
      return Array.isArray(ideas) ? ideas : [ideas]
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError)
      return getMockIdeas(formData)
    }

  } catch (error) {
    console.error('AI service error:', error)
    return getMockIdeas(formData)
  }
}

const getMockIdeas = (formData) => {
  const baseIdeas = [
    {
      title: "AI Code Reviewer",
      description: "An intelligent code review platform that uses machine learning to identify bugs, security vulnerabilities, and performance issues in real-time. Integrates with popular development workflows.",
      marketSize: "Large",
      difficulty: "High",
      timeToMarket: "6-12 months",
      revenuePotential: "High",
      tags: ["AI", "Developer Tools", "SaaS"],
      industry: "Technology"
    },
    {
      title: "EcoTrack Carbon",
      description: "A comprehensive carbon footprint tracking app for individuals and small businesses. Uses AI to analyze lifestyle choices and provides personalized recommendations for reducing environmental impact.",
      marketSize: "Medium",
      difficulty: "Medium",
      timeToMarket: "3-6 months",
      revenuePotential: "Medium",
      tags: ["Sustainability", "Mobile App", "AI"],
      industry: "Environmental"
    },
    {
      title: "MindSpace VR",
      description: "A virtual reality platform for mental health therapy and meditation. Provides immersive environments designed by psychologists to help with anxiety, depression, and stress management.",
      marketSize: "Large",
      difficulty: "High",
      timeToMarket: "1-2 years",
      revenuePotential: "Very High",
      tags: ["VR", "Mental Health", "Healthcare"],
      industry: "Healthcare"
    }
  ]

  // Customize ideas based on user input
  const interests = formData.interests.toLowerCase()
  
  if (interests.includes('ai') || interests.includes('artificial intelligence')) {
    return [baseIdeas[0], ...baseIdeas.slice(1, 3)]
  } else if (interests.includes('health') || interests.includes('fitness')) {
    return [baseIdeas[2], baseIdeas[0], baseIdeas[1]]
  } else if (interests.includes('environment') || interests.includes('sustainability')) {
    return [baseIdeas[1], baseIdeas[2], baseIdeas[0]]
  }

  return baseIdeas
}