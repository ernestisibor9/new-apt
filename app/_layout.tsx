import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider
} from '@react-navigation/native'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import 'react-native-reanimated'
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { useColorScheme } from '@/hooks/use-color-scheme'

export const unstable_settings = {
  anchor: '(tabs)'
}

export default function RootLayout () {
  const colorScheme = useColorScheme()

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name='index' options={{ headerShown: false }} />
          <Stack.Screen name='marketnews/[id]' options={{ headerShown: true, title: 'Market News Details' }} />
          <Stack.Screen name='marketnews/index' options={{ headerShown: true, title: 'Market News' }} />
          <Stack.Screen name='dailypricelist' options={{ headerShown: false }} />
          <Stack.Screen name='login' options={{ headerShown: false }} />
          <Stack.Screen name='signup' options={{ headerShown: false }} />
          <Stack.Screen name='signupfirstscreen' options={{ headerShown: false }} />
          <Stack.Screen name='pricechart' options={{ headerShown: false }} />
          <Stack.Screen name='pricealertsignupfirstscreen' options={{ headerShown: false }} />
          <Stack.Screen name='pricealertsignupsecondscreen' options={{ headerShown: false }} />
          <Stack.Screen name='verificationsuccess' options={{ headerShown: true }} />
          <Stack.Screen name='marketnewsverification' options={{ headerShown: false }} />
          <Stack.Screen name='otpverification' options={{ headerShown: false }} />
          <Stack.Screen name='(tabs)' options={{ headerShown: false }} />
          <Stack.Screen name='modal' options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
        <StatusBar style='auto' />
      </ThemeProvider>
    </GestureHandlerRootView>
  )
}
