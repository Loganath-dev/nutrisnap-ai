import React, { useEffect } from 'react'
import { View, Text, StyleSheet } from 'react-native'
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg'
import Animated, {
  useSharedValue,
  withTiming,
  withDelay,
  useAnimatedProps,
  Easing,
} from 'react-native-reanimated'
import { COLORS } from '../constants/colors'

const AnimatedCircle = Animated.createAnimatedComponent(Circle)

interface Props {
  eaten: number
  goal: number
  size?: number
}

export function CalorieRing({ eaten, goal, size = 120 }: Props) {
  const strokeWidth = 10
  const radius = (size - strokeWidth * 2) / 2
  const circumference = 2 * Math.PI * radius
  const progress = Math.min(eaten / goal, 1)
  const animatedProgress = useSharedValue(0)

  useEffect(() => {
    animatedProgress.value = withDelay(
      300,
      withTiming(progress, { duration: 900, easing: Easing.bezier(0.4, 0, 0.2, 1) })
    )
  }, [progress])

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - animatedProgress.value),
  }))

  const pct = Math.round(progress * 100)
  const remaining = Math.max(goal - eaten, 0)

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={{ position: 'absolute' }}>
        <Defs>
          <LinearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={COLORS.accent} />
            <Stop offset="100%" stopColor={COLORS.secondary} />
          </LinearGradient>
        </Defs>
        {/* Track */}
        <Circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={COLORS.accentLight}
          strokeWidth={strokeWidth}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        {/* Fill */}
        <AnimatedCircle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke="url(#ringGrad)"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeLinecap="round"
          animatedProps={animatedProps}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={styles.center}>
        <Text style={styles.eaten}>{eaten}</Text>
        <Text style={styles.label}>of {goal} kcal</Text>
        <Text style={styles.pct}>{pct}%</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  eaten: { fontSize: 22, fontWeight: '800', color: COLORS.textPrimary, letterSpacing: -0.5 },
  label: { fontSize: 10, color: COLORS.textMuted, marginTop: 1 },
  pct: { fontSize: 12, fontWeight: '600', color: COLORS.accent, marginTop: 2 },
})
