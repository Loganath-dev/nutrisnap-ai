import React, { useState } from 'react'
import {
  View, Text, StyleSheet, TouchableOpacity, Image,
  SafeAreaView, ActivityIndicator, Alert, ScrollView,
} from 'react-native'
import * as ImagePicker from 'expo-image-picker'
import { useNavigation } from '@react-navigation/native'
import { COLORS } from '../constants/colors'
import { SPACING, RADIUS, SHADOW } from '../constants/layout'
import { analyzeFood } from '../services/ai/openaiProvider'
import { useAppSelector, useAppDispatch } from '../hooks/useAppSelector'
import { startScan, scanSuccess, scanError } from '../store/scanSlice'

const OPENAI_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY ?? ''

export function ScanScreen() {
  const navigation = useNavigation<any>()
  const dispatch = useAppDispatch()
  const goals = useAppSelector(s => s.goals)
  const { isLoading, error } = useAppSelector(s => s.scan)
  const [imageUri, setImageUri] = useState<string | null>(null)
  const [base64, setBase64] = useState<string | null>(null)

  const pickImage = async (fromCamera: boolean) => {
    const perm = fromCamera
      ? await ImagePicker.requestCameraPermissionsAsync()
      : await ImagePicker.requestMediaLibraryPermissionsAsync()

    if (!perm.granted) {
      Alert.alert('Permission needed', 'Please allow access to continue.')
      return
    }

    const result = fromCamera
      ? await ImagePicker.launchCameraAsync({ base64: true, quality: 0.8, exif: false })
      : await ImagePicker.launchImageLibraryAsync({ base64: true, quality: 0.8, exif: false })

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri)
      setBase64(result.assets[0].base64 ?? null)
    }
  }

  const handleAnalyze = async () => {
    if (!base64 || !imageUri) return
    dispatch(startScan(imageUri))
    try {
      const result = await analyzeFood(base64, 'image/jpeg', goals, OPENAI_KEY)
      dispatch(scanSuccess(result))
      navigation.navigate('Result')
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Analysis failed. Please try again.'
      dispatch(scanError(msg))
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>

        <Text style={styles.title}>Scan Your Meal</Text>
        <Text style={styles.sub}>Take a photo or choose from your library</Text>

        {/* Preview */}
        <View style={styles.previewWrap}>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.preview} resizeMode="cover" />
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.placeholderIcon}>📷</Text>
              <Text style={styles.placeholderText}>Tap below to add your meal photo</Text>
            </View>
          )}
        </View>

        {/* Buttons */}
        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.pickBtn} onPress={() => pickImage(true)}>
            <Text style={styles.pickIcon}>📸</Text>
            <Text style={styles.pickText}>Camera</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.pickBtn} onPress={() => pickImage(false)}>
            <Text style={styles.pickIcon}>🖼️</Text>
            <Text style={styles.pickText}>Gallery</Text>
          </TouchableOpacity>
        </View>

        {/* Error */}
        {error && (
          <View style={styles.errorCard}>
            <Text style={styles.errorText}>⚠️ {error}</Text>
          </View>
        )}

        {/* Analyse */}
        {imageUri && (
          <TouchableOpacity
            style={[styles.analyzeBtn, isLoading && styles.analyzeBtnLoading]}
            onPress={handleAnalyze}
            disabled={isLoading}
            activeOpacity={0.85}
          >
            {isLoading ? (
              <View style={styles.loadingRow}>
                <ActivityIndicator color={COLORS.textInverse} size="small" />
                <Text style={styles.analyzeBtnText}>Identifying ingredients...</Text>
              </View>
            ) : (
              <Text style={styles.analyzeBtnText}>✨ Analyse with AI</Text>
            )}
          </TouchableOpacity>
        )}

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { padding: SPACING.xl, paddingBottom: 100 },
  title: { fontSize: 24, fontWeight: '800', color: COLORS.textPrimary, marginBottom: SPACING.xs },
  sub: { fontSize: 14, color: COLORS.textMuted, marginBottom: SPACING.xl },
  previewWrap: {
    borderRadius: RADIUS.xxl, overflow: 'hidden',
    aspectRatio: 4 / 3, marginBottom: SPACING.xl,
    ...SHADOW.md,
  },
  preview: { width: '100%', height: '100%' },
  placeholder: {
    flex: 1, backgroundColor: COLORS.accentLight,
    alignItems: 'center', justifyContent: 'center',
    borderRadius: RADIUS.xxl, borderWidth: 2, borderStyle: 'dashed', borderColor: COLORS.accent,
  },
  placeholderIcon: { fontSize: 56, marginBottom: SPACING.md },
  placeholderText: { fontSize: 14, color: COLORS.accent, fontWeight: '500', textAlign: 'center', paddingHorizontal: SPACING.xl },
  btnRow: { flexDirection: 'row', gap: SPACING.md, marginBottom: SPACING.xl },
  pickBtn: {
    flex: 1, backgroundColor: COLORS.card, borderRadius: RADIUS.xl,
    padding: SPACING.xl, alignItems: 'center', gap: SPACING.sm,
    borderWidth: 1.5, borderColor: COLORS.border, ...SHADOW.sm,
  },
  pickIcon: { fontSize: 28 },
  pickText: { fontSize: 13, fontWeight: '600', color: COLORS.textSecondary },
  errorCard: {
    backgroundColor: COLORS.errorLight, borderRadius: RADIUS.lg,
    padding: SPACING.lg, marginBottom: SPACING.lg,
  },
  errorText: { fontSize: 13, color: COLORS.error, fontWeight: '500' },
  analyzeBtn: {
    backgroundColor: COLORS.accent, borderRadius: RADIUS.xl,
    padding: SPACING.xl, alignItems: 'center', ...SHADOW.lg,
  },
  analyzeBtnLoading: { opacity: 0.8 },
  analyzeBtnText: { fontSize: 16, fontWeight: '700', color: COLORS.textInverse },
  loadingRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
})
