import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { isSameDay, isYesterday, parseISO } from 'date-fns'

interface UserState {
  name: string
  streak: number
  lastLogDate: string | null
  weight: number
  height: number
  age: number
  activityLevel: 'Sedentary' | 'Light' | 'Moderate' | 'Active' | 'Very Active'
  goal: 'Lose weight' | 'Maintain' | 'Gain muscle'
  onboardingComplete: boolean
}

const initialState: UserState = {
  name: '',
  streak: 0,
  lastLogDate: null,
  weight: 70,
  height: 170,
  age: 25,
  activityLevel: 'Moderate',
  goal: 'Lose weight',
  onboardingComplete: false,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setProfile(state, action: PayloadAction<Partial<UserState>>) {
      return { ...state, ...action.payload }
    },
    logMealToday(state) {
      const today = new Date()
      const todayStr = today.toISOString().split('T')[0]
      if (!state.lastLogDate) {
        state.streak = 1
        state.lastLogDate = todayStr
        return
      }
      const lastDate = parseISO(state.lastLogDate)
      if (isSameDay(lastDate, today)) return
      if (isYesterday(lastDate)) {
        state.streak += 1
      } else {
        state.streak = 1
      }
      state.lastLogDate = todayStr
    },
    completeOnboarding(state) {
      state.onboardingComplete = true
    },
  },
})

export const { setProfile, logMealToday, completeOnboarding } = userSlice.actions
export default userSlice.reducer
