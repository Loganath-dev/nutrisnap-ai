import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { COLORS } from '../constants/colors'
import { SPACING, RADIUS, SHADOW } from '../constants/layout'
import { FoodEntry } from '../store/diarySlice'

interface Props {
  entry: FoodEntry
  onDelete?: () => void
}

export function FoodItem({ entry, onDelete }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.emoji}>
        <Text style={styles.emojiText}>{entry.emoji}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{entry.name}</Text>
        <Text style={styles.macros}>P {entry.protein}g · C {entry.carbs}g · F {entry.fat}g</Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.calories}>{entry.calories}</Text>
        <Text style={styles.kcal}>kcal</Text>
      </View>
      {onDelete && (
        <TouchableOpacity onPress={onDelete} style={styles.deleteBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Text style={styles.deleteText}>×</Text>
        </TouchableOpacity>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg, padding: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOW.sm,
  },
  emoji: {
    width: 40, height: 40, borderRadius: RADIUS.md,
    backgroundColor: COLORS.accentLight,
    alignItems: 'center', justifyContent: 'center',
    marginRight: SPACING.md,
  },
  emojiText: { fontSize: 20 },
  info: { flex: 1 },
  name: { fontSize: 14, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 2 },
  macros: { fontSize: 11, color: COLORS.textMuted },
  right: { alignItems: 'flex-end', marginRight: SPACING.sm },
  calories: { fontSize: 16, fontWeight: '700', color: COLORS.accent },
  kcal: { fontSize: 10, color: COLORS.textMuted },
  deleteBtn: { padding: 4 },
  deleteText: { fontSize: 20, color: COLORS.textMuted, lineHeight: 20 },
})
