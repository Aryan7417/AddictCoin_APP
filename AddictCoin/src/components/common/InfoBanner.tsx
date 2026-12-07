// import React from 'react';
// import { StyleSheet, Text, View } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { colors, radius, typography } from '@/theme';


// type Props = { title: string; sub?: string; icon?: keyof typeof Ionicons.glyphMap };



// export function InfoBanner({ title, sub, icon = 'shield-checkmark-outline' }: Props) {
//   return (
//     <View style={styles.box}>
//       <Ionicons name={icon} size={24} color={colors.primary} style={{ marginRight: 12 }} />
//       <View style={{ flex: 1 }}>
//         <Text style={{ color: colors.primary, fontWeight: '700' }}>{title}</Text>
//         {sub ? <Text style={typography.small}>{sub}</Text> : null}
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   box: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primarySoft, borderRadius: radius.md, padding: 16 },
// });



import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, useTheme } from '@/theme';

type Props = { title: string; sub?: string; icon?: keyof typeof Ionicons.glyphMap };

export function InfoBanner({ title, sub, icon = 'shield-checkmark-outline' }: Props) {
  const { colors, type } = useTheme();
  return (
    <View style={[styles.box, { backgroundColor: colors.primarySoft }]}>
      <Ionicons name={icon} size={24} color={colors.primary} style={{ marginRight: 12 }} />
      <View style={{ flex: 1 }}>
        <Text style={{ color: colors.primary, fontWeight: '700' }}>{title}</Text>
        {sub ? <Text style={type.small}>{sub}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flexDirection: 'row', alignItems: 'center', borderRadius: radius.md, padding: 16 },
});