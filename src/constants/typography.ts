import { StyleSheet } from 'react-native'
import { COLORS } from './colors'

export const TEXT = StyleSheet.create({
  h1: { fontSize: 28, fontWeight: '700', color: COLORS.textPrimary, letterSpacing: -0.5 },
  h2: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary, letterSpacing: -0.3 },
  h3: { fontSize: 18, fontWeight: '600', color: COLORS.textPrimary },
  h4: { fontSize: 15, fontWeight: '600', color: COLORS.textPrimary },
  body: { fontSize: 14, fontWeight: '400', color: COLORS.textSecondary },
  bodyMed: { fontSize: 14, fontWeight: '500', color: COLORS.textPrimary },
  small: { fontSize: 12, fontWeight: '400', color: COLORS.textMuted },
  smallMed: { fontSize: 12, fontWeight: '500', color: COLORS.textSecondary },
  numLarge: { fontSize: 48, fontWeight: '800', color: COLORS.textPrimary, letterSpacing: -1 },
  numMed: { fontSize: 24, fontWeight: '700', color: COLORS.textPrimary },
  label: { fontSize: 11, fontWeight: '600', color: COLORS.textMuted, letterSpacing: 0.5, textTransform: 'uppercase' },
})
