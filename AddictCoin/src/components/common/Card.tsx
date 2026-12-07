// import React, { ReactNode } from 'react';
// import { StyleProp, View, ViewStyle } from 'react-native';
// import { colors, radius, spacing } from '@/theme';

// export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
//   return (
//     <View style={[{ backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md, marginBottom: spacing.md }, style]}>
//       {children}
//     </View>
//   );
// }


import React, { ReactNode } from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { radius, spacing, useTheme } from '@/theme';

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { colors } = useTheme();
  return (
    <View style={[{ backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md, marginBottom: spacing.md }, style]}>
      {children}
    </View>
  );
}