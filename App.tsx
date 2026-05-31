import React from 'react'
import { StatusBar } from 'expo-status-bar'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { View, ActivityIndicator } from 'react-native'
import { store, persistor } from './src/store'
import { RootNavigator } from './src/navigation/RootNavigator'
import { COLORS } from './src/constants/colors'

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate
        loading={
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background }}>
            <ActivityIndicator color={COLORS.accent} size="large" />
          </View>
        }
        persistor={persistor}
      >
        <StatusBar style="dark" backgroundColor={COLORS.background} />
        <RootNavigator />
      </PersistGate>
    </Provider>
  )
}
