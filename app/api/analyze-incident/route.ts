import { generateObject } from 'ai'
import { z } from 'zod'

const client = require('ai')

export const runtime = 'nodejs'

const severityAnalysisSchema = z.object({
  score: z.number().min(0).max(100).describe('Severity score from 0-100'),
  category: z.string().describe('Emergency category'),
  recommendedActions: z.array(z.string()).describe('List of recommended actions'),
  summary: z.string().describe('Brief analysis summary'),
})

export async function POST(request: Request) {
  try {
    const { type, description, affectedPeople } = await request.json()

    const result = await generateObject({
      model: 'openai/gpt-4o-mini',
      schema: severityAnalysisSchema,
      prompt: `Analyze this emergency incident and provide severity analysis:
      
Type: ${type}
Description: ${description}
Affected People: ${affectedPeople}

Provide a severity score (0-100), categorize the emergency, recommend immediate actions, and provide a brief summary.`,
    })

    return Response.json(result.object)
  } catch (error) {
    console.error('AI Analysis Error:', error)
    return Response.json(
      {
        score: 50,
        category: 'Unknown',
        recommendedActions: ['Assess situation', 'Contact authorities', 'Clear area if needed'],
        summary: 'Unable to complete AI analysis - using default assessment',
      },
      { status: 200 }
    )
  }
}
