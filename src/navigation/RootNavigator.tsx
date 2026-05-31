import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { useAppSelector } from '../hooks/useAppSelector'
import { TabNavigator } from './TabNavigator'
import { OnboardingScreen } from '../screens/OnboardingScreen'
import { ResultScreen } from '../screens/ResultScreen'

const Stack = createStackNavigator()

export function RootNavigator() {
  const onboardingComplete = useAppSelector(s => s.user.onboardingComplete)

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!onboardingComplete ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : (
          <>
            <Stack.Screen name="Main" component={TabNavigator} />
            <Stack.Screen
              name="Result"
              component={ResultScreen}
              options={{ presentation: 'modal' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  )
}
