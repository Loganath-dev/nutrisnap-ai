import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, ScrollView, SafeAreaView, ActivityIndicator } from 'react-native'
import { format, subDays } from 'date-fns'
import { COLORS } from '../constants/colors'
import { SPACING, RADIUS, SHADOW } from '../constants/layout'
import { useAppSelector } from '../hooks/useAppSelector'
import { generateInsights } from '../services/ai/openaiProvider'

const INSIGHT_ICONS = ['💡', '📈', '⚡', '🎯', '🔥']

const OPENAI_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY ?? ''

export function InsightsScreen() {
  const goals = useAppSelector(s => s.goals)
  const allEntries = useAppSelector(s => s.diary.entries)
  const [insights, setInsights] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  // Build last 7 days calorie totals
  const weeklyCalories = Array.from({ length: 7 }, (_, i) => {
    const date = format(subDays(new Date(), 6 - i), 'yyyy-MM-dd')
    return (allEntries[date] ?? []).reduce((sum, e) => sum + e.calories, 0)
  })

  const avgCalories = Math.round(weeklyCalories.reduce((a, b) => a + b, 0) / 7)
  const daysLogged = weeklyCalories.filter(c => c > 0).length

  useEffect(() => {
    if (daysLogged < 1) return
    setLoading(true)
    generateInsights(weeklyCalories, goals, OPENAI_KEY)
      .then(setInsights)
      .finally(() => setLoading(false))
  }, [daysLogged])

  const staticInsights = [
    { icon: '📊', title: 'Weekly Average', value: `${avgCalories} kcal/day`, sub: `Goal: ${goals.calories} kcal` },
    { icon: '📅', title: 'Days Logged', value: `${daysLogged} of 7`, sub: daysLogged >= 5 ? 'Great consistency!' : 'Keep logging daily' },
    { icon: '🏆', title: 'Best Day', value: `${Math.max(...weeklyCalories)} kcal`, sub: 'Highest intake this week' },
  ]

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <Text style={styles.title}>Smart Insights</Text>
        <Text style={styles.sub}>AI-powered analysis of your nutrition habits</Text>

        {/* Stats cards */}
        <View style={styles.statsGrid}>
          {staticInsights.map((s, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statIcon}>{s.icon}</Text>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statTitle}>{s.title}</Text>
              <Text style={styles.statSub}>{s.sub}</Text>
            </View>
          ))}
        </View>

        {/* AI Insights */}
        <Text style={styles.sectionTitle}>AI Coach Insights</Text>
        {loading ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator color={COLORS.accent} size="large" />
            <Text style={styles.loadingText}>Analysing your week...</Text>
          </View>
        ) : insights.length > 0 ? (
          insights.map((insight, i) => (
            <View key={i} style={styles.insightCard}>
              <View style={styles.insightIcon}>
                <Text style={styles.insightIconText}>{INSIGHT_ICONS[i % INSIGHT_ICONS.length]}</Text>
              </View>
              <Text style={styles.insightText}>{insight}</Text>
            </View>
          ))
        ) : daysLogged < 1 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={styles.emptyText}>Log at least one meal to unlock AI insights!</Text>
          </View>
        ) : null}

        {/* Weekly bar chart */}
        <Text style={[styles.sectionTitle, { marginTop: SPACING.xl }]}>This Week</Text>
        <View style={styles.chartCard}>
          {weeklyCalories.map((cal, i) => {
            const date = subDays(new Date(), 6 - i)
            const pct = goals.calories > 0 ? Math.min(cal / goals.calories, 1) : 0
            const isToday = i === 6
            const isOver = cal > goals.calories
            return (
              <View key={i} style={styles.barCol}>
                <View style={styles.barWrap}>
                  <View style={[styles.bar, {
                    height: `${Math.max(pct * 100, 4)}%`,
                    backgroundColor: isToday ? COLORS.accent : isOver ? COLORS.error : COLORS.success,
                  }]} />
                </View>
                <Text style={[styles.barDay, isToday && styles.barDayActive]}>
                  {format(date, 'EEE')[0]}
                </Text>
              </View>
            )
          })}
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
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.md, marginBottom: SPACING.xl },
  statCard: {
    flex: 1, minWidth: '45%', backgroundColor: COLORS.card,
    borderRadius: RADIUS.xl, padding: SPACING.lg, ...SHADOW.sm,
  },
  statIcon: { fontSize: 24, marginBottom: SPACING.sm },
  statValue: { fontSize: 20, fontWeight: '800', color: COLORS.textPrimary, letterSpacing: -0.5 },
  statTitle: { fontSize: 12, fontWeight: '600', color: COLORS.textSecondary, marginTop: 2 },
  statSub: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.md },
  loadingWrap: { alignItems: 'center', paddingVertical: SPACING.xxxl },
  loadingText: { fontSize: 14, color: COLORS.textMuted, marginTop: SPACING.md },
  insightCard: {
    flexDirection: 'row', alignItems: 'flex-start',
    backgroundColor: COLORS.card, borderRadius: RADIUS.xl,
    padding: SPACING.lg, marginBottom: SPACING.md, ...SHADOW.sm,
  },
  insightIcon: {
    width: 40, height: 40, borderRadius: RADIUS.md,
    backgroundColor: COLORS.accentLight, alignItems: 'center',
    justifyContent: 'center', marginRight: SPACING.md,
  },
  insightIconText: { fontSize: 20 },
  insightText: { flex: 1, fontSize: 14, color: COLORS.textSecondary, lineHeight: 21 },
  emptyCard: {
    backgroundColor: COLORS.card, borderRadius: RADIUS.xl,
    padding: SPACING.xxxl, alignItems: 'center', ...SHADOW.sm,
  },
  emptyIcon: { fontSize: 40, marginBottom: SPACING.md },
  emptyText: { fontSize: 14, color: COLORS.textMuted, textAlign: 'center' },
  chartCard: {
    backgroundColor: COLORS.card, borderRadius: RADIUS.xl,
    padding: SPACING.xl, flexDirection: 'row',
    alignItems: 'flex-end', height: 160, ...SHADOW.sm,
  },
  barCol: { flex: 1, alignItems: 'center', height: '100%' },
  barWrap: { flex: 1, width: '60%', justifyContent: 'flex-end' },
  bar: { width: '100%', borderRadius: RADIUS.sm, minHeight: 4 },
  barDay: { fontSize: 11, color: COLORS.textMuted, marginTop: 6, fontWeight: '500' },
  barDayActive: { color: COLORS.accent, fontWeight: '800' },
})
