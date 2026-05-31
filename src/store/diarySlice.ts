import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface FoodEntry {
  id: string
  name: string
  calories: number
  protein: number
  carbs: number
  fat: number
  fiber: number
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks'
  emoji: string
  timestamp: number
  healthScore: number
}

interface DiaryState {
  entries: Record<string, FoodEntry[]>
}

const initialState: DiaryState = {
  entries: {},
}

const diarySlice = createSlice({
  name: 'diary',
  initialState,
  reducers: {
    addEntry(state, action: PayloadAction<{ date: string; entry: FoodEntry }>) {
      const { date, entry } = action.payload
      if (!state.entries[date]) state.entries[date] = []
      state.entries[date].push(entry)
    },
    removeEntry(state, action: PayloadAction<{ date: string; id: string }>) {
      const { date, id } = action.payload
      state.entries[date] = (state.entries[date] ?? []).filter(e => e.id !== id)
    },
    clearDay(state, action: PayloadAction<string>) {
      state.entries[action.payload] = []
    },
  },
})

export const { addEntry, removeEntry, clearDay } = diarySlice.actions
export default diarySlice.reducer
