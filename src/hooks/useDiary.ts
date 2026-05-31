import { format } from 'date-fns'
import { useAppSelector, useAppDispatch } from './useAppSelector'
import { addEntry, removeEntry, FoodEntry } from '../store/diarySlice'
import { logMealToday } from '../store/userSlice'

export function useDiary(date?: string) {
  const dispatch = useAppDispatch()
  const today = date ?? format(new Date(), 'yyyy-MM-dd')
  const entries = useAppSelector(s => s.diary.entries[today] ?? [])

  const totals = entries.reduce(
    (acc, e) => ({
      calories: acc.calories + e.calories,
      protein: acc.protein + e.protein,
      carbs: acc.carbs + e.carbs,
      fat: acc.fat + e.fat,
      fiber: acc.fiber + e.fiber,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  )

  const grouped = {
    Breakfast: entries.filter(e => e.mealType === 'Breakfast'),
    Lunch: entries.filter(e => e.mealType === 'Lunch'),
    Dinner: entries.filter(e => e.mealType === 'Dinner'),
    Snacks: entries.filter(e => e.mealType === 'Snacks'),
  }

  const add = (entry: FoodEntry) => {
    dispatch(addEntry({ date: today, entry }))
    dispatch(logMealToday())
  }

  const remove = (id: string) => dispatch(removeEntry({ date: today, id }))

  return { entries, totals, grouped, add, remove, today }
}
