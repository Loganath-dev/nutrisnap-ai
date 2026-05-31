import React, { useState } from 'react'
import {
  View, Text, StyleSheet, TouchableOpacity, TextInput,
  SafeAreaView, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native'
import { COLORS } from '../constants/colors'
import { SPACING, RADIUS, SHADOW } from '../constants/layout'
import { useAppDispatch } from '../hooks/useAppSelector'
import { setProfile, completeOnboarding } from '../store/userSlice'
import { updateGoals } from '../store/goalsSlice'

type Step = 'welcome' | 'goals' | 'body'

export function OnboardingScreen() {
  const dispatch = useAppDispatch()
  const [step, setStep] = useState<Step>('welcome')
  const [name, setName] = useState('')
  const [calories, setCalories] = useState('2000')
  const [protein, setProtein] = useState('120')
  const [weight, setWeight] = useState('70')
  const [height, setHeight] = useState('170')
  const [goal, setGoal] = useState<'Lose weight' | 'Maintain' | 'Gain muscle'>('Lose weight')

  const goalOptions: Array<'Lose weight' | 'Maintain' | 'Gain muscle'> = ['Lose weight', 'Maintain', 'Gain muscle']

  const handleFinish = () => {
    dispatch(setProfile({ name, weight: +weight, height: +height, goal }))
    dispatch(updateGoals({ calories: +calories, protein: +protein, carbs: 250, fat: 65 }))
    dispatch(completeOnboarding())
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

          {/* Progress dots */}
          <View style={styles.dots}>
            {(['welcome', 'goals', 'body'] as Step[]).map(s => (
              <View key={s} style={[styles.dot, step === s && styles.dotActive]} />
            ))}
          </View>

          {step === 'welcome' && (
            <View style={styles.stepWrap}>
              <Text style={styles.hero}>🥗</Text>
              <Text style={styles.h1}>Welcome to{'\n'}NutriSnap AI</Text>
              <Text style={styles.sub}>Snap a photo of any meal and get instant AI-powered nutrition insights.</Text>
              <Text style={styles.inputLabel}>What's your name?</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Your name"
                placeholderTextColor={COLORS.textMuted}
                autoFocus
              />
              <TouchableOpacity
                style={[styles.btn, !name && styles.btnDisabled]}
                onPress={() => name && setStep('goals')}
              >
                <Text style={styles.btnText}>Continue →</Text>
              </TouchableOpacity>
            </View>
          )}

          {step === 'goals' && (
            <View style={styles.stepWrap}>
              <Text style={styles.hero}>🎯</Text>
              <Text style={styles.h1}>Set Your{'\n'}Daily Goals</Text>
              <Text style={styles.sub}>We'll use these to personalise your AI coach feedback.</Text>

              <Text style={styles.inputLabel}>Daily Calories (kcal)</Text>
              <TextInput style={styles.input} value={calories} onChangeText={setCalories} keyboardType="numeric" placeholderTextColor={COLORS.textMuted} />

              <Text style={styles.inputLabel}>Protein Target (g)</Text>
              <TextInput style={styles.input} value={protein} onChangeText={setProtein} keyboardType="numeric" placeholderTextColor={COLORS.textMuted} />

              <Text style={styles.goalLabel}>Your goal</Text>
              <View style={styles.goalRow}>
                {goalOptions.map(g => (
                  <TouchableOpacity
                    key={g}
                    style={[styles.goalChip, goal === g && styles.goalChipActive]}
                    onPress={() => setGoal(g)}
                  >
                    <Text style={[styles.goalChipText, goal === g && styles.goalChipTextActive]}>{g}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <TouchableOpacity style={styles.btn} onPress={() => setStep('body')}>
                <Text style={styles.btnText}>Continue →</Text>
              </TouchableOpacity>
            </View>
          )}

          {step === 'body' && (
            <View style={styles.stepWrap}>
              <Text style={styles.hero}>📊</Text>
              <Text style={styles.h1}>Body Stats</Text>
              <Text style={styles.sub}>Helps us personalise your nutrition recommendations.</Text>

              <Text style={styles.inputLabel}>Weight (kg)</Text>
              <TextInput style={styles.input} value={weight} onChangeText={setWeight} keyboardType="numeric" placeholderTextColor={COLORS.textMuted} />

              <Text style={styles.inputLabel}>Height (cm)</Text>
              <TextInput style={styles.input} value={height} onChangeText={setHeight} keyboardType="numeric" placeholderTextColor={COLORS.textMuted} />

              <TouchableOpacity style={[styles.btn, styles.btnGreen]} onPress={handleFinish}>
                <Text style={styles.btnText}>Start Tracking 🚀</Text>
              </TouchableOpacity>
            </View>
          )}

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { flexGrow: 1, padding: SPACING.xl },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginTop: SPACING.xxl, marginBottom: SPACING.xxxl },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.border },
  dotActive: { width: 24, backgroundColor: COLORS.accent },
  stepWrap: { flex: 1 },
  hero: { fontSize: 64, textAlign: 'center', marginBottom: SPACING.xl },
  h1: { fontSize: 30, fontWeight: '800', color: COLORS.textPrimary, textAlign: 'center', letterSpacing: -0.5, marginBottom: SPACING.md },
  sub: { fontSize: 15, color: COLORS.textSecondary, textAlign: 'center', lineHeight: 22, marginBottom: SPACING.xxxl },
  inputLabel: { fontSize: 13, fontWeight: '600', color: COLORS.textSecondary, marginBottom: SPACING.sm },
  input: {
    backgroundColor: COLORS.card, borderRadius: RADIUS.lg,
    padding: SPACING.lg, fontSize: 16, color: COLORS.textPrimary,
    borderWidth: 1.5, borderColor: COLORS.border,
    marginBottom: SPACING.lg, ...SHADOW.sm,
  },
  goalLabel: { fontSize: 13, fontWeight: '600', color: COLORS.textSecondary, marginBottom: SPACING.sm },
  goalRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginBottom: SPACING.xl },
  goalChip: {
    paddingHorizontal: SPACING.lg, paddingVertical: SPACING.sm,
    borderRadius: RADIUS.full, borderWidth: 1.5, borderColor: COLORS.border,
    backgroundColor: COLORS.card,
  },
  goalChipActive: { borderColor: COLORS.accent, backgroundColor: COLORS.accentLight },
  goalChipText: { fontSize: 13, fontWeight: '500', color: COLORS.textSecondary },
  goalChipTextActive: { color: COLORS.accent, fontWeight: '700' },
  btn: {
    backgroundColor: COLORS.accent, borderRadius: RADIUS.lg,
    padding: SPACING.lg, alignItems: 'center', marginTop: SPACING.sm,
    ...SHADOW.md,
  },
  btnDisabled: { opacity: 0.4 },
  btnGreen: { backgroundColor: COLORS.success },
  btnText: { fontSize: 16, fontWeight: '700', color: COLORS.textInverse },
})
