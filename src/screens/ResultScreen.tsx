import React, { useState } from 'react'
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Image, SafeAreaView, Alert,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { format } from 'date-fns'
import { COLORS } from '../constants/colors'
import { SPACING, RADIUS, SHADOW } from '../constants/layout'
import { MacroBar } from '../components/MacroBar'
import { CoachCard } from '../components/CoachCard'
import { ImprovementChips } from '../components/ImprovementChips'
import { useAppSelector } from '../hooks/useAppSelector'
import { useDiary } from '../hooks/useDiary'
import { FoodEntry } from '../store/diarySlice'

const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'] as const
type MealType = typeof MEAL_TYPES[number]

const MEAL_EMOJIS: Record<string, string> = {
  salad: '🥗', pizza: '🍕', burger: '🍔', chicken: '🍗', rice: '🍚',
  pasta: '🍝', soup: '🍲', sandwich: '🥪', sushi: '🍣', tacos: '🌮',
  wrap: '🌯', noodles: '🍜', steak: '🥩', fish: '🐟', eggs: '🍳',
  oats: '🥣', yogurt: '🥛', fruit: '🍎', smoothie: '🥤', coffee: '☕',
}

function guessEmoji(name: string): string {
  const lower = name.toLowerCase()
  for (const [key, emoji] of Object.entries(MEAL_EMOJIS)) {
    if (lower.includes(key)) return emoji
  }
  return '🍽️'
}

export function ResultScreen() {
  const navigation = useNavigation<any>()
  const result = useAppSelector(s => s.scan.result)
  const imageUri = useAppSelector(s => s.scan.imageUri)
  const goals = useAppSelector(s => s.goals)
  const [mealType, setMealType] = useState<MealType>('Lunch')
  const { add } = useDiary()

  if (!result) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.noResult}>No result to show.</Text>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>Go back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    )
  }

  const handleAdd = () => {
    const entry: FoodEntry = {
      id: Date.now().toString(),
      name: result.meal_name,
      calories: result.calories,
      protein: result.protein_g,
      carbs: result.carbs_g,
      fat: result.fat_g,
      fiber: result.fiber_g,
      mealType,
      emoji: guessEmoji(result.meal_name),
      timestamp: Date.now(),
      healthScore: result.health_score,
    }
    add(entry)
    navigation.navigate('Home')
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Image preview */}
        {imageUri && (
          <Image source={{ uri: imageUri }} style={styles.mealImage} resizeMode="cover" />
        )}

        {/* Name + accuracy */}
        <View style={styles.nameRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.mealName}>{result.meal_name}</Text>
            <Text style={styles.desc}>{result.description}</Text>
          </View>
          <View style={styles.accuracyPill}>
            <Text style={styles.accuracyText}>{result.accuracy_percent}% Match</Text>
          </View>
        </View>

        {/* Big calorie */}
        <View style={styles.calorieCard}>
          <Text style={styles.calNum}>{result.calories}</Text>
          <Text style={styles.calLabel}>kcal</Text>
          <Text style={styles.servingSize}>{result.serving_size}</Text>
        </View>

        {/* Macros */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nutrition Breakdown</Text>
          <View style={styles.card}>
            <MacroBar label="Protein" value={result.protein_g} goal={goals.protein} color={COLORS.protein} lightColor={COLORS.proteinLight} delay={0} />
            <MacroBar label="Carbs" value={result.carbs_g} goal={goals.carbs} color={COLORS.carbs} lightColor={COLORS.carbsLight} delay={100} />
            <MacroBar label="Fat" value={result.fat_g} goal={goals.fat} color={COLORS.fat} lightColor={COLORS.fatLight} delay={200} />
            <MacroBar label="Fiber" value={result.fiber_g} goal={25} color={COLORS.fiber} lightColor={COLORS.fiberLight} delay={300} />
          </View>
        </View>

        {/* Micro stats */}
        <View style={styles.microRow}>
          <View style={styles.microCard}>
            <Text style={styles.microVal}>{result.sugar_g}g</Text>
            <Text style={styles.microLabel}>Sugar</Text>
          </View>
          <View style={styles.microCard}>
            <Text style={styles.microVal}>{result.sodium_mg}mg</Text>
            <Text style={styles.microLabel}>Sodium</Text>
          </View>
          <View style={styles.microCard}>
            <Text style={styles.microVal}>{result.health_score}/10</Text>
            <Text style={styles.microLabel}>Health</Text>
          </View>
        </View>

        {/* AI Coach */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>AI Coach</Text>
          <CoachCard message={result.coach_message} healthScore={result.health_score} />
        </View>

        {/* Improvements */}
        {result.improvement_suggestions.length > 0 && (
          <View style={styles.section}>
            <ImprovementChips suggestions={result.improvement_suggestions} />
          </View>
        )}

        {/* Meal type picker */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add to</Text>
          <View style={styles.mealTypeRow}>
            {MEAL_TYPES.map(m => (
              <TouchableOpacity
                key={m}
                style={[styles.mealTypeChip, mealType === m && styles.mealTypeChipActive]}
                onPress={() => setMealType(m)}
              >
                <Text style={[styles.mealTypeText, mealType === m && styles.mealTypeTextActive]}>{m}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Add to diary */}
        <TouchableOpacity style={styles.addBtn} onPress={handleAdd} activeOpacity={0.85}>
          <Text style={styles.addBtnText}>✅ Add to Diary</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { paddingBottom: 100 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  noResult: { fontSize: 16, color: COLORS.textMuted, marginBottom: SPACING.lg },
  backBtn: { backgroundColor: COLORS.accent, borderRadius: RADIUS.lg, paddingHorizontal: SPACING.xl, paddingVertical: SPACING.md },
  backBtnText: { color: COLORS.textInverse, fontWeight: '700' },
  mealImage: { width: '100%', height: 220, marginBottom: SPACING.xl },
  nameRow: { flexDirection: 'row', alignItems: 'flex-start', paddingHorizontal: SPACING.xl, marginBottom: SPACING.lg },
  mealName: { fontSize: 22, fontWeight: '800', color: COLORS.textPrimary, letterSpacing: -0.3, marginBottom: 4 },
  desc: { fontSize: 13, color: COLORS.textMuted, lineHeight: 18 },
  accuracyPill: {
    backgroundColor: COLORS.successLight, borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs, marginLeft: SPACING.md,
  },
  accuracyText: { fontSize: 12, fontWeight: '700', color: COLORS.success },
  calorieCard: {
    backgroundColor: COLORS.accentLight, marginHorizontal: SPACING.xl,
    borderRadius: RADIUS.xl, padding: SPACING.xl, alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  calNum: { fontSize: 56, fontWeight: '900', color: COLORS.accent, letterSpacing: -2 },
  calLabel: { fontSize: 16, fontWeight: '600', color: COLORS.textMuted, marginTop: -4 },
  servingSize: { fontSize: 12, color: COLORS.textMuted, marginTop: SPACING.xs },
  section: { paddingHorizontal: SPACING.xl, marginBottom: SPACING.xl },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.md },
  card: { backgroundColor: COLORS.card, borderRadius: RADIUS.xl, padding: SPACING.xl, ...SHADOW.sm },
  microRow: { flexDirection: 'row', paddingHorizontal: SPACING.xl, gap: SPACING.md, marginBottom: SPACING.xl },
  microCard: {
    flex: 1, backgroundColor: COLORS.card, borderRadius: RADIUS.lg,
    padding: SPACING.md, alignItems: 'center', ...SHADOW.sm,
  },
  microVal: { fontSize: 16, fontWeight: '800', color: COLORS.textPrimary },
  microLabel: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  mealTypeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  mealTypeChip: {
    paddingHorizontal: SPACING.lg, paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full, borderWidth: 1.5, borderColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  mealTypeChipActive: { borderColor: COLORS.accent, backgroundColor: COLORS.accentLight },
  mealTypeText: { fontSize: 13, fontWeight: '500', color: COLORS.textSecondary },
  mealTypeTextActive: { color: COLORS.accent, fontWeight: '700' },
  addBtn: {
    backgroundColor: COLORS.success, borderRadius: RADIUS.xl,
    padding: SPACING.xl, marginHorizontal: SPACING.xl,
    alignItems: 'center', ...SHADOW.lg,
  },
  addBtnText: { fontSize: 16, fontWeight: '700', color: COLORS.textInverse },
})
