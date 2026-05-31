import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface GoalsState {
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber: number
}

const initialState: GoalsState = {
  calories: 2000,
  protein: 120,
  carbs: 250,
  fat: 65,
  fiber: 25,
}

const goalsSlice = createSlice({
  name: 'goals',
  initialState,
  reducers: {
    updateGoals(state, action: PayloadAction<Partial<GoalsState>>) {
      return { ...state, ...action.payload }
    },
  },
})

export const { updateGoals } = goalsSlice.actions
export default goalsSlice.reducer
