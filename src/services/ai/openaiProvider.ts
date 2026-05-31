import { NutritionResult, UserGoals } from './types'

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions'

function buildPrompt(goals: UserGoals): string {
  return `You are a professional dietitian and AI nutrition coach.
Analyze the food in this image and return ONLY valid JSON — no markdown, no explanation, no code fences.

User daily goals: ${goals.calories} kcal, ${goals.protein}g protein, ${goals.carbs}g carbs, ${goals.fat}g fat.

Return exactly this JSON structure:
{
  "meal_name": "Name of the dish",
  "description": "One sentence description",
  "accuracy_percent": 92,
  "calories": 450,
  "protein_g": 25,
  "carbs_g": 45,
  "fat_g": 18,
  "fiber_g": 6,
  "sugar_g": 8,
  "sodium_mg": 620,
  "serving_size": "1 plate (~350g)",
  "health_score": 7,
  "health_note": "One sentence on nutritional quality",
  "ingredients": ["ingredient1", "ingredient2"],
  "improvement_suggestions": [
    {
      "nutrient": "Protein",
      "change": "+12g",
      "direction": "up",
      "suggestion": "Add 2 boiled eggs or 100g chicken"
    }
  ],
  "coach_message": "Personalized advice referencing the user's goals and remaining budget."
}`
}

function parseResponse(text: string): NutritionResult {
  try {
    const clean = text.replace(/```json\n?/g, '').replace(/```/g, '').trim()
    return JSON.parse(clean) as NutritionResult
  } catch {
    const match = text.match(/\{[\s\S]*\}/)
    if (match) return JSON.parse(match[0]) as NutritionResult
    throw new Error('Could not parse AI response. Please try again.')
  }
}

export async function analyzeFood(
  imageBase64: string,
  mimeType: string,
  goals: UserGoals,
  apiKey: string
): Promise<NutritionResult> {
  const response = await fetch(OPENAI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      max_tokens: 1000,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType};base64,${imageBase64}`,
                detail: 'high',
              },
            },
            {
              type: 'text',
              text: buildPrompt(goals),
            },
          ],
        },
      ],
    }),
  })

  if (!response.ok) {
    const err = await response.json()
    throw new Error(err.error?.message ?? `OpenAI API error ${response.status}`)
  }

  const data = await response.json()
  const text: string = data.choices?.[0]?.message?.content ?? ''
  return parseResponse(text)
}

export async function generateInsights(
  weeklyCalories: number[],
  goals: UserGoals,
  apiKey: string
): Promise<string[]> {
  const avg = Math.round(weeklyCalories.reduce((a, b) => a + b, 0) / weeklyCalories.length)
  const response = await fetch(OPENAI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      max_tokens: 300,
      messages: [
        {
          role: 'user',
          content: `You are a nutrition coach. A user tracked their calories for 7 days: ${weeklyCalories.join(', ')} kcal. Their daily goal is ${goals.calories} kcal. Average: ${avg} kcal.
Return ONLY a JSON array of exactly 3 short insight strings (max 80 chars each) — no markdown.
Example: ["Insight one here.", "Insight two here.", "Insight three here."]`,
        },
      ],
    }),
  })

  if (!response.ok) return ['Keep logging meals to unlock insights!', 'Consistency is key to reaching your goal.', 'Try to hit your protein target daily.']

  const data = await response.json()
  const text: string = data.choices?.[0]?.message?.content ?? '[]'
  try {
    const clean = text.replace(/```json\n?/g, '').replace(/```/g, '').trim()
    return JSON.parse(clean) as string[]
  } catch {
    return ['Keep logging meals to unlock insights!', 'Consistency is key to reaching your goal.', 'Try to hit your protein target daily.']
  }
}
