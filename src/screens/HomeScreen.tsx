import React from 'react'
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  FlatList, SafeAreaView,
} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { COLORS } from '../constants/colors'
import { SPACING, RADIUS, SHADOW } from '../constants/layout'
import { CalorieRing } from '../components/CalorieRing'
import { MacroBar } from '../components/MacroBar'
import { FoodItem } from '../components/FoodItem'
import { useAppSelector } from '../hooks/useAppSelector'
import { useDiary } from '../hooks/useDiary'

const MEAL_ICONS: Record<string, string> = {
  Breakfast: '☀️',
  Lunch: '🌤️',
  Dinner: '🌙',
  Snacks: '🍎',
}

export function HomeScreen() {
  const navigation = useNavigation<any>()
  const name = useAppSelector(s => s.user.name)
  const streak = useAppSelector(s => s.user.streak)
  const goals = useAppSelector(s => s.goals)
  const { totals, grouped, remove } = useDiary()

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting},</Text>
            <Text style={styles.name}>{name || 'there'} 👋</Text>
          </View>
          {streak > 0 && (
            <View style={styles.streak}>
              <Text style={styles.streakFire}>🔥</Text>
              <Text style={styles.streakNum}>{streak}</Text>
              <Text style={styles.streakLabel}>day{streak !== 1 ? 's' : ''}</Text>
            </View>
          )}
        </View>

        {/* Calorie Ring Card */}
        <View style={styles.ringCard}>
          <CalorieRing eaten={totals.calories} goal={goals.calories} size={140} />
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statNum}>{goals.calories}</Text>
              <Text style={styles.statLabel}>Goal</Text>
            </View>
            <View style={[styles.statDivider]} />
            <View style={styles.stat}>
              <Text style={[styles.statNum, { color: COLORS.accent }]}>{Math.max(goals.calories - totals.calories, 0)}</Text>
              <Text style={styles.statLabel}>Remaining</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={[styles.statNum, { color: COLORS.success }]}>{totals.calories}</Text>
              <Text style={styles.statLabel}>Eaten</Text>
            </View>
          </View>
        </View>

        {/* Macros */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Macros</Text>
          <View style={styles.macroCard}>
            <MacroBar label="Protein" value={totals.protein} goal={goals.protein} color={COLORS.protein} lightColor={COLORS.proteinLight} delay={0} />
            <MacroBar label="Carbs" value={totals.carbs} goal={goals.carbs} color={COLORS.carbs} lightColor={COLORS.carbsLight} delay={100} />
            <MacroBar label="Fat" value={totals.fat} goal={goals.fat} color={COLORS.fat} lightColor={COLORS.fatLight} delay={200} />
          </View>
        </View>

        {/* Snap FAB */}
        <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('Scan')} activeOpacity={0.85}>
          <Text style={styles.fabIcon}>📸</Text>
          <Text style={styles.fabText}>Snap a Meal</Text>
        </TouchableOpacity>

        {/* Diary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Today's Diary</Text>
          {(Object.keys(MEAL_ICONS) as Array<keyof typeof MEAL_ICONS>).map(meal => {
            const items = grouped[meal as keyof typeof grouped]
            if (!items.length) return null
            return (
              <View key={meal} style={styles.mealGroup}>
                <Text style={styles.mealHeader}>{MEAL_ICONS[meal]} {meal}</Text>
                {items.map(entry => (
                  <FoodItem key={entry.id} entry={entry} onDelete={() => remove(entry.id)} />
                ))}
              </View>
            )
          })}
          {!totals.calories && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>🍽️</Text>
              <Text style={styles.emptyText}>No meals logged yet.</Text>
              <Text style={styles.emptySub}>Snap a photo to get started!</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SPACING.xl, paddingBottom: 100 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.xl },
  greeting: { fontSize: 14, color: COLORS.textMuted, fontWeight: '500' },
  name: { fontSize: 22, fontWeight: '800', color: COLORS.textPrimary },
  streak: {
    backgroundColor: COLORS.secondaryLight, borderRadius: RADIUS.full,
    paddingHorizontal: SPACING.md, paddingVertical: SPACING.xs,
    flexDirection: 'row', alignItems: 'center', gap: 4,
  },
  streakFire: { fontSize: 16 },
  streakNum: { fontSize: 16, fontWeight: '800', color: COLORS.secondary },
  streakLabel: { fontSize: 11, color: COLORS.secondary, fontWeight: '500' },
  ringCard: {
    backgroundColor: COLORS.card, borderRadius: RADIUS.xxl,
    padding: SPACING.xl, alignItems: 'center', marginBottom: SPACING.xl,
    ...SHADOW.md,
  },
  statsRow: { flexDirection: 'row', marginTop: SPACING.xl, width: '100%' },
  stat: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 18, fontWeight: '800', color: COLORS.textPrimary },
  statLabel: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  statDivider: { width: 1, backgroundColor: COLORS.divider, marginHorizontal: SPACING.sm },
  section: { marginBottom: SPACING.xl },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary, marginBottom: SPACING.md },
  macroCard: {
    backgroundColor: COLORS.card, borderRadius: RADIUS.xl,
    padding: SPACING.xl, ...SHADOW.sm,
  },
  fab: {
    backgroundColor: COLORS.accent, borderRadius: RADIUS.xl,
    padding: SPACING.xl, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'center', gap: SPACING.sm,
    marginBottom: SPACING.xl, ...SHADOW.lg,
  },
  fabIcon: { fontSize: 20 },
  fabText: { fontSize: 16, fontWeight: '700', color: COLORS.textInverse },
  mealGroup: { marginBottom: SPACING.lg },
  mealHeader: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary, marginBottom: SPACING.sm, textTransform: 'uppercase', letterSpacing: 0.5 },
  emptyState: { alignItems: 'center', paddingVertical: SPACING.xxxl },
  emptyIcon: { fontSize: 48, marginBottom: SPACING.md },
  emptyText: { fontSize: 16, fontWeight: '600', color: COLORS.textSecondary },
  emptySub: { fontSize: 13, color: COLORS.textMuted, marginTop: 4 },
})
