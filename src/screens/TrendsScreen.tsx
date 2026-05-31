import React from 'react'
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native'
import { format, subDays } from 'date-fns'
import { COLORS } from '../constants/colors'
import { SPACING, RADIUS, SHADOW } from '../constants/layout'
import { useAppSelector } from '../hooks/useAppSelector'

export function TrendsScreen() {
  const goals = useAppSelector(s => s.goals)
  const allEntries = useAppSelector(s => s.diary.entries)

  const days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i)
    const key = format(date, 'yyyy-MM-dd')
    const entries = allEntries[key] ?? []
    return {
      label: format(date, 'EEE'),
      date: key,
      calories: entries.reduce((s, e) => s + e.calories, 0),
      protein: entries.reduce((s, e) => s + e.protein, 0),
      carbs: entries.reduce((s, e) => s + e.carbs, 0),
      fat: entries.reduce((s, e) => s + e.fat, 0),
      isToday: i === 6,
    }
  })

  const maxCal = Math.max(...days.map(d => d.calories), goals.calories)

  const avgCalories = Math.round(days.reduce((s, d) => s + d.calories, 0) / 7)
  const avgProtein = Math.round(days.reduce((s, d) => s + d.protein, 0) / 7)
  const avgCarbs = Math.round(days.reduce((s, d) => s + d.carbs, 0) / 7)
  const avgFat = Math.round(days.reduce((s, d) => s + d.fat, 0) / 7)

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <Text style={styles.title}>Weekly Trends</Text>
        <Text style={styles.sub}>Your nutrition over the last 7 days</Text>

        {/* Calorie bar chart */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Calories</Text>
          <View style={styles.chartCard}>
            {/* Goal line indicator */}
            <View style={[styles.goalLine, { bottom: `${(goals.calories / maxCal) * 72}%` }]}>
              <Text style={styles.goalLineLabel}>{goals.calories} kcal goal</Text>
            </View>
            <View style={styles.barsRow}>
              {days.map((d, i) => {
                const pct = maxCal > 0 ? d.calories / maxCal : 0
                const isOver = d.calories > goals.calories
                return (
                  <View key={i} style={styles.barCol}>
                    <Text style={styles.barValue}>{d.calories > 0 ? d.calories : ''}</Text>
                    <View style={styles.barTrack}>
                      <View style={[styles.barFill, {
                        height: `${Math.max(pct * 100, d.calories > 0 ? 4 : 0)}%`,
                        backgroundColor: d.isToday ? COLORS.accent : isOver ? COLORS.error : COLORS.success,
                      }]} />
                    </View>
                    <Text style={[styles.barLabel, d.isToday && styles.barLabelActive]}>{d.label}</Text>
                  </View>
                )
              })}
            </View>
          </View>
        </View>

        {/* 7-day averages */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>7-Day Averages</Text>
          <View style={styles.avgCard}>
            {[
              { label: 'Calories', val: `${avgCalories} kcal`, goal: goals.calories, color: COLORS.accent },
              { label: 'Protein', val: `${avgProtein}g`, goal: goals.protein, color: COLORS.protein },
              { label: 'Carbs', val: `${avgCarbs}g`, goal: goals.carbs, color: COLORS.carbs },
              { label: 'Fat', val: `${avgFat}g`, goal: goals.fat, color: COLORS.fat },
            ].map((item, i) => {
              const pct = Math.min((item.goal > 0 ? (item.label === 'Calories' ? avgCalories : item.label === 'Protein' ? avgProtein : item.label === 'Carbs' ? avgCarbs : avgFat) / item.goal : 0), 1)
              return (
                <View key={i} style={styles.avgRow}>
                  <Text style={styles.avgLabel}>{item.label}</Text>
                  <View style={styles.avgBarWrap}>
                    <View style={[styles.avgBar, { width: `${pct * 100}%`, backgroundColor: item.color }]} />
                  </View>
                  <Text style={[styles.avgVal, { color: item.color }]}>{item.val}</Text>
                </View>
              )
            })}
          </View>
        </View>

        {/* Summary */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Week Summary</Text>
          <Text style={styles.summaryText}>
            {avgCalories < goals.calories
              ? `You're averaging ${goals.calories - avgCalories} kcal below your goal. Consider adding healthy snacks.`
              : `You're averaging ${avgCalories - goals.calories} kcal above your goal. Try lighter meals for dinner.`}
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SPACING.xl, paddingBottom: 100 },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.textPrimary, marginBottom: SPACING.xs },
  sub: { fontSize: 14, color: COLORS.textMuted, marginBottom: SPACING.xl },
  section: { marginBottom: SPACING.xl },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.md },
  chartCard: {
    backgroundColor: COLORS.card, borderRadius: RADIUS.xl,
    padding: SPACING.xl, height: 220, position: 'relative', ...SHADOW.sm,
  },
  goalLine: {
    position: 'absolute', left: SPACING.xl, right: SPACING.xl,
    borderTopWidth: 1.5, borderColor: COLORS.accent, borderStyle: 'dashed',
  },
  goalLineLabel: { fontSize: 10, color: COLORS.accent, position: 'absolute', right: 0, top: -14, fontWeight: '600' },
  barsRow: { flexDirection: 'row', alignItems: 'flex-end', height: '90%', marginTop: 'auto' },
  barCol: { flex: 1, alignItems: 'center', height: '100%', justifyContent: 'flex-end' },
  barValue: { fontSize: 9, color: COLORS.textMuted, marginBottom: 2, textAlign: 'center' },
  barTrack: { width: '55%', height: '80%', justifyContent: 'flex-end' },
  barFill: { width: '100%', borderRadius: RADIUS.sm },
  barLabel: { fontSize: 11, color: COLORS.textMuted, marginTop: 4, fontWeight: '500' },
  barLabelActive: { color: COLORS.accent, fontWeight: '800' },
  avgCard: { backgroundColor: COLORS.card, borderRadius: RADIUS.xl, padding: SPACING.xl, ...SHADOW.sm },
  avgRow: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.md },
  avgLabel: { width: 70, fontSize: 13, fontWeight: '500', color: COLORS.textSecondary },
  avgBarWrap: { flex: 1, height: 8, backgroundColor: COLORS.border, borderRadius: RADIUS.full, marginHorizontal: SPACING.sm, overflow: 'hidden' },
  avgBar: { height: '100%', borderRadius: RADIUS.full },
  avgVal: { fontSize: 12, fontWeight: '700', width: 60, textAlign: 'right' },
  summaryCard: {
    backgroundColor: COLORS.accentLight, borderRadius: RADIUS.xl,
    padding: SPACING.xl, borderWidth: 1, borderColor: COLORS.border,
  },
  summaryTitle: { fontSize: 15, fontWeight: '700', color: COLORS.accent, marginBottom: SPACING.sm },
  summaryText: { fontSize: 14, color: COLORS.textSecondary, lineHeight: 21 },
})
