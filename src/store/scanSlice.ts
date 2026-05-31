import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { NutritionResult } from '../services/ai/types'

interface ScanState {
  isLoading: boolean
  result: NutritionResult | null
  error: string | null
  imageUri: string | null
}

const initialState: ScanState = {
  isLoading: false,
  result: null,
  error: null,
  imageUri: null,
}

const scanSlice = createSlice({
  name: 'scan',
  initialState,
  reducers: {
    startScan(state, action: PayloadAction<string>) {
      state.isLoading = true
      state.result = null
      state.error = null
      state.imageUri = action.payload
    },
    scanSuccess(state, action: PayloadAction<NutritionResult>) {
      state.isLoading = false
      state.result = action.payload
    },
    scanError(state, action: PayloadAction<string>) {
      state.isLoading = false
      state.error = action.payload
    },
    clearScan(state) {
      state.isLoading = false
      state.result = null
      state.error = null
      state.imageUri = null
    },
  },
})

export const { startScan, scanSuccess, scanError, clearScan } = scanSlice.actions
export default scanSlice.reducer
