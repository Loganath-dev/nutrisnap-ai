import React, { useState } from 'react'
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, TextInput } from 'react-native'
import { COLORS } from '../constants/colors'
import { SPACING, RADIUS, SHADOW } from '../constants/layout'
import { useAppSelector, useAppDispatch } from '../hooks/useAppSelector'
import { setProfile } from '../store/userSlice'
import { updateGoals } from '../store/goalsSlice'

export function ProfileScreen() {
  const dispatch = useAppDispatch()
  const user = useAppSelector(s => s.user)
  const goals = useAppSelector(s => s.goals)
  const streak = user.streak

  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user.name)
  const [calories, setCalories] = useState(String(goals.calories))
  const [protein, setProtein] = useState(String(goals.protein))

  const save = () => {
    dispatch(setProfile({ name }))
    dispatch(updateGoals({ calories: +calories, protein: +protein }))
    setEditing(false)
  }

  const achievements = [
    { icon: '🥗', label: 'First Snap', earned: true },
    { icon: '🔥', label: '3-Day Streak', earned: streak >= 3 },
    { icon: '⚡', label: '7-Day Streak', earned: streak >= 7 },
    { icon: '🏆', label: '30-Day Streak', earned: streak >= 30 },
    { icon: '💪', label: 'Protein Goal', earned: false },
    { icon: '🌟', label: 'Perfect Week', earned: false },
  ]

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        {/* Avatar */}
        <View style={styles.avatarSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.name ? user.name[0].toUpperCase() : '?'}</Text>
          </View>
          <Text style={styles.userName}>{user.name || 'Traveller'}</Text>
          <Text style={styles.userGoal}>{user.goal}</Text>
        </View>

        {/* Streak */}
        <View style={styles.streakCard}>
          <Text style={styles.streakFire}>🔥</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.streakNum}>{streak} Day Streak</Text>
            <Text style={styles.streakSub}>{streak >= 7 ? "You're on fire! Keep it up!" : 'Log daily to build your streak'}</Text>
          </View>
        </View>

        {/* Goals card */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Daily Goals</Text>
            <TouchableOpacity onPress={() => editing ? save() : setEditing(true)}>
              <Text style={styles.editBtn}>{editing ? 'Save' : 'Edit'}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.card}>
            {editing ? (
              <>
                <View style={styles.inputRow}>
                  <Text style={styles.inputLabel}>Calories</Text>
                  <TextInput style={styles.input} value={calories} onChangeText={setCalories} keyboardType="numeric" />
                </View>
                <View style={styles.inputRow}>
                  <Text style={styles.inputLabel}>Protein (g)</Text>
                  <TextInput style={styles.input} value={protein} onChangeText={setProtein} keyboardType="numeric" />
                </View>
                <View style={styles.inputRow}>
                  <Text style={styles.inputLabel}>Name</Text>
                  <TextInput style={styles.input} value={name} onChangeText={setName} />
                </View>
              </>
            ) : (
              <>
                {[
                  { label: 'Calories', val: `${goals.calories} kcal`, color: COLORS.accent },
                  { label: 'Protein', val: `${goals.protein}g`, color: COLORS.protein },
                  { label: 'Carbs', val: `${goals.carbs}g`, color: COLORS.carbs },
                  { label: 'Fat', val: `${goals.fat}g`, color: COLORS.fat },
                ].map((g, i) => (
                  <View key={i} style={styles.goalRow}>
                    <Text style={styles.goalLabel}>{g.label}</Text>
                    <Text style={[styles.goalVal, { color: g.color }]}>{g.val}</Text>
                  </View>
                ))}
              </>
            )}
          </View>
        </View>

        {/* Body stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Body Stats</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statVal}>{user.weight}kg</Text>
              <Text style={styles.statLabel}>Weight</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statVal}>{user.height}cm</Text>
              <Text style={styles.statLabel}>Height</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statVal}>{user.activityLevel}</Text>
              <Text style={styles.statLabel}>Activity</Text>
            </View>
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <View style={styles.achieveGrid}>
            {achievements.map((a, i) => (
              <View key={i} style={[styles.achieveCard, !a.earned && styles.achieveCardLocked]}>
                <Text style={[styles.achieveIcon, !a.earned && styles.achieveIconLocked]}>{a.icon}</Text>
                <Text style={[styles.achieveLabel, !a.earned && styles.achieveLabelLocked]}>{a.label}</Text>
              </View>
            ))}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SPACING.xl, paddingBottom: 100 },
  avatarSection: { alignItems: 'center', marginBottom: SPACING.xl },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: COLORS.accentLight, alignItems: 'center', justifyContent: 'center',
    marginBottom: SPACING.md, borderWidth: 3, borderColor: COLORS.accent,
  },
  avatarText: { fontSize: 32, fontWeight: '800', color: COLORS.accent },
  userName: { fontSize: 22, fontWeight: '800', color: COLORS.textPrimary },
  userGoal: { fontSize: 13, color: COLORS.textMuted, marginTop: 4 },
  streakCard: {
    backgroundColor: COLORS.secondaryLight, borderRadius: RADIUS.xl,
    padding: SPACING.xl, flexDirection: 'row', alignItems: 'center',
    gap: SPACING.md, marginBottom: SPACING.xl, borderWidth: 1, borderColor: COLORS.secondary + '30',
  },
  streakFire: { fontSize: 32 },
  streakNum: { fontSize: 18, fontWeight: '800', color: COLORS.secondary },
  streakSub: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
  section: { marginBottom: SPACING.xl },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.md },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: COLORS.textPrimary },
  editBtn: { fontSize: 14, fontWeight: '700', color: COLORS.accent },
  card: { backgroundColor: COLORS.card, borderRadius: RADIUS.xl, padding: SPACING.xl, ...SHADOW.sm },
  goalRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: SPACING.sm },
  goalLabel: { fontSize: 14, color: COLORS.textSecondary },
  goalVal: { fontSize: 14, fontWeight: '700' },
  inputRow: { marginBottom: SPACING.md },
  inputLabel: { fontSize: 12, fontWeight: '600', color: COLORS.textMuted, marginBottom: 4 },
  input: {
    backgroundColor: COLORS.cardAlt, borderRadius: RADIUS.md,
    padding: SPACING.md, fontSize: 14, color: COLORS.textPrimary,
    borderWidth: 1, borderColor: COLORS.border,
  },
  statsGrid: { flexDirection: 'row', gap: SPACING.md },
  statCard: {
    flex: 1, backgroundColor: COLORS.card, borderRadius: RADIUS.xl,
    padding: SPACING.lg, alignItems: 'center', ...SHADOW.sm,
  },
  statVal: { fontSize: 15, fontWeight: '800', color: COLORS.textPrimary },
  statLabel: { fontSize: 11, color: COLORS.textMuted, marginTop: 2 },
  achieveGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.md },
  achieveCard: {
    width: '30%', backgroundColor: COLORS.card, borderRadius: RADIUS.xl,
    padding: SPACING.md, alignItems: 'center', ...SHADOW.sm,
  },
  achieveCardLocked: { opacity: 0.4 },
  achieveIcon: { fontSize: 28, marginBottom: SPACING.xs },
  achieveIconLocked: { filter: 'grayscale(1)' } as any,
  achieveLabel: { fontSize: 11, fontWeight: '600', color: COLORS.textSecondary, textAlign: 'center' },
  achieveLabelLocked: { color: COLORS.textMuted },
})
