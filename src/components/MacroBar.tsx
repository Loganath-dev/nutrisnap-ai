import React, { useEffect } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import Animated, { useSharedValue, withTiming, withDelay, useAnimatedStyle, Easing } from 'react-native-reanimated'
import { COLORS } from '../constants/colors'
import { SPACING, RADIUS } from '../constants/layout'

interface Props {
  label: string
  value: number
  goal: number
  color: string
  lightColor: string
  unit?: string
  delay?: number
}

export function MacroBar({ label, value, goal, color, lightColor, unit = 'g', delay = 0 }: Props) {
  const progress = Math.min(value / goal, 1)
  const width = useSharedValue(0)

  useEffect(() => {
    width.value = withDelay(delay, withTiming(progress, { duration: 800, easing: Easing.bezier(0.4, 0, 0.2, 1) }))
  }, [progress])

  const animStyle = useAnimatedStyle(() => ({ flex: width.value }))

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>{label}</Text>
        <Text style={[styles.value, { color }]}>{value}{unit} <Text style={styles.goal}>/ {goal}{unit}</Text></Text>
      </View>
      <View style={[styles.track, { backgroundColor: lightColor }]}>
        <Animated.View style={[styles.fill, { backgroundColor: color }, animStyle]} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { marginBottom: SPACING.md },
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  label: { fontSize: 13, fontWeight: '500', color: COLORS.textSecondary },
  value: { fontSize: 13, fontWeight: '700' },
  goal: { fontWeight: '400', color: COLORS.textMuted },
  track: { height: 7, borderRadius: RADIUS.full, flexDirection: 'row', overflow: 'hidden' },
  fill: { borderRadius: RADIUS.full },
})
