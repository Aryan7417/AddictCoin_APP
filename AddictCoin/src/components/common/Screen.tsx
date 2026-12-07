// import React, { ReactNode } from 'react';
// import { ScrollView, Text, View } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { spacing, typography } from '@/theme';

// type Props = { title?: string; subtitle?: string; children: ReactNode };

// export function Screen({ title, subtitle, children }: Props) {
//   return (
//     <SafeAreaView style={{ flex: 1 }} edges={['top']}>
//       <ScrollView
//         contentContainerStyle={{ padding: spacing.lg, paddingBottom: 32 }}
//         showsVerticalScrollIndicator={false}>
//         {title ? (
//           <View style={{ marginBottom: spacing.lg }}>
//             <Text style={typography.h1}>{title}</Text>
//             {subtitle ? <Text style={[typography.body, { marginTop: 4 }]}>{subtitle}</Text> : null}
//           </View>
//         ) : null}
//         {children}
//       </ScrollView>
//     </SafeAreaView>
//   );
// }



import React, { ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { spacing, useTheme } from '@/theme';

type Props = { title?: string; subtitle?: string; children: ReactNode };

export function Screen({ title, subtitle, children }: Props) {
  const { colors, type } = useTheme();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <ScrollView
        contentContainerStyle={{ padding: spacing.lg, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}>
        {title ? (
          <View style={{ marginBottom: spacing.lg }}>
            <Text style={type.h1}>{title}</Text>
            {subtitle ? <Text style={[type.body, { marginTop: 4 }]}>{subtitle}</Text> : null}
          </View>
        ) : null}
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}