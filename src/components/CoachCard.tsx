import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { COLORS } from '../constants/colors'
import { SPACING, RADIUS, SHADOW } from '../constants/layout'

interface Props {
  message: string
  healthScore: number
}

function ScoreColor(score: number) {
  if (score >= 7) return COLORS.success
  if (score >= 5) return COLORS.warning
  return COLORS.error
}

export function CoachCard({ message, healthScore }: Props) {
  const color = ScoreColor(healthScore)

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconWrap}>
          <Text style={styles.icon}>🤖</Text>
        </View>
        <Text style={styles.title}>AI Nutrition Coach</Text>
        <View style={[styles.scorePill, { backgroundColor: color + '20' }]}>
          <Text style={[styles.scoreText, { color }]}>{healthScore}/10</Text>
        </View>
      </View>
      <Text style={styles.message}>{message}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl,
    padding: SPACING.xl,
    borderWidth: 1.5,
    borderColor: COLORS.accentLight,
    ...SHADOW.md,
  },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.md },
  iconWrap: {
    width: 36, height: 36, borderRadius: RADIUS.md,
    backgroundColor: COLORS.accentLight,
    alignItems: 'center', justifyContent: 'center',
    marginRight: SPACING.sm,
  },
  icon: { fontSize: 18 },
  title: { flex: 1, fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
  scorePill: {
    paddingHorizontal: SPACING.sm, paddingVertical: 4,
    borderRadius: RADIUS.full,
  },
  scoreText: { fontSize: 12, fontWeight: '700' },
  message: { fontSize: 14, color: COLORS.textSecondary, lineHeight: 21 },
})
