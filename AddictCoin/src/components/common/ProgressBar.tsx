
// import React from 'react';
// import { View } from 'react-native';
// import { colors } from '@/theme';

// export function ProgressBar({ value, max }: { value: number; max: number }) {
//   const pct = Math.min(100, Math.max(0, (value / max) * 100));
//   return (
//     <View style={{ height: 7, backgroundColor: colors.primarySoft, borderRadius: 4, marginTop: 10 }}>
//       <View style={{ height: 7, width: `${pct}%`, backgroundColor: colors.hero, borderRadius: 4 }} />
//     </View>
//   );
// }


import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';

export function ProgressBar({ value, max }: { value: number; max: number }) {
  const { colors } = useTheme();
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <View style={{ height: 7, backgroundColor: colors.primarySoft, borderRadius: 4, marginTop: 10 }}>
      <View style={{ height: 7, width: `${pct}%`, backgroundColor: colors.hero, borderRadius: 4 }} />
    </View>
  );
}