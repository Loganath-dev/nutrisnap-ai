export interface ImprovementSuggestion {
  nutrient: string
  change: string
  direction: 'up' | 'down'
  suggestion: string
}

export interface NutritionResult {
  meal_name: string
  description: string
  accuracy_percent: number
  calories: number
  protein_g: number
  carbs_g: number
  fat_g: number
  fiber_g: number
  sugar_g: number
  sodium_mg: number
  serving_size: string
  health_score: number
  health_note: string
  ingredients: string[]
  improvement_suggestions: ImprovementSuggestion[]
  coach_message: string
}

export interface UserGoals {
  calories: number
  protein: number
  carbs: number
  fat: number
}
