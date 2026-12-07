// import React from 'react';
// import { Stack } from 'expo-router';
// import { StatusBar } from 'expo-status-bar';
// import { SafeAreaProvider } from 'react-native-safe-area-context';
// import { colors } from '@/theme';

// export default function RootLayout() {
//   return (
//     <SafeAreaProvider>
//       <StatusBar style="dark" />
//       <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }} />
//     </SafeAreaProvider>
//   );
// }

import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useTheme } from '@/theme';

export default function RootLayout() {
  const { colors, isDark } = useTheme();
  return (
    <SafeAreaProvider>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }} />
    </SafeAreaProvider>
  );
}