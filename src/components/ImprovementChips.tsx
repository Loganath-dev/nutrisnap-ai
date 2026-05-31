import React from 'react'
import { View, Text, StyleSheet, ScrollView } from 'react-native'
import { COLORS } from '../constants/colors'
import { SPACING, RADIUS } from '../constants/layout'
import { ImprovementSuggestion } from '../services/ai/types'

interface Props {
  suggestions: ImprovementSuggestion[]
}

const NUTRIENT_COLORS: Record<string, { bg: string; text: string }> = {
  Protein: { bg: COLORS.proteinLight, text: COLORS.protein },
  Carbs: { bg: COLORS.carbsLight, text: COLORS.carbs },
  Fat: { bg: COLORS.fatLight, text: COLORS.fat },
  Fiber: { bg: COLORS.fiberLight, text: COLORS.fiber },
  Calories: { bg: COLORS.accentLight, text: COLORS.accent },
}

export function ImprovementChips({ suggestions }: Props) {
  if (!suggestions.length) return null

  return (
    <View>
      <Text style={styles.title}>Suggestions</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>
        {suggestions.map((s, i) => {
          const colors = NUTRIENT_COLORS[s.nutrient] ?? { bg: COLORS.accentLight, text: COLORS.accent }
          return (
            <View key={i} style={[styles.chip, { backgroundColor: colors.bg }]}>
              <Text style={[styles.change, { color: colors.text }]}>{s.change} {s.nutrient}</Text>
              <Text style={styles.suggestion} numberOfLines={2}>{s.suggestion}</Text>
            </View>
          )
        })}
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  title: { fontSize: 13, fontWeight: '600', color: COLORS.textSecondary, marginBottom: SPACING.sm },
  scroll: { marginHorizontal: -SPACING.lg },
  chip: {
    borderRadius: RADIUS.lg, padding: SPACING.md,
    marginRight: SPACING.sm, marginLeft: SPACING.lg,
    minWidth: 130, maxWidth: 160,
  },
  change: { fontSize: 13, fontWeight: '700', marginBottom: 4 },
  suggestion: { fontSize: 11, color: COLORS.textSecondary, lineHeight: 16 },
})
