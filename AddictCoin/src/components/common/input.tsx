// import React, { useState } from 'react';
// import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { colors, radius, spacing } from '@/theme';


// type Props = TextInputProps & {
//   label: string;
//   icon: keyof typeof Ionicons.glyphMap;
//   error?: string;
//   valid?: boolean;
//   secure?: boolean;
// };



// export function Input({ label, icon, error, valid, secure, ...rest }: Props) {
//   const [hidden, setHidden] = useState(!!secure);
//   return (
//     <View style={{ marginBottom: spacing.md }}>
//       <Text style={styles.label}>{label}</Text>
//       <View style={[styles.box, !!error && styles.boxError]}>
//         <Ionicons name={icon} size={20} color={error ? colors.danger : colors.muted} style={{ marginRight: 10 }} />
//         <TextInput
//           style={styles.input}
//           placeholderTextColor={colors.muted}
//           secureTextEntry={hidden}
//           autoCapitalize="none"
//           {...rest}
//         />
//         {secure ? (
//           <Pressable onPress={() => setHidden(!hidden)} hitSlop={10}>
//             <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={20} color={error ? colors.danger : colors.muted} />
//           </Pressable>
//         ) : valid ? (
//           <Ionicons name="checkmark" size={20} color={colors.success} />
//         ) : null}
//       </View>
//       {error ? (
//         <View style={styles.errorRow}>
//           <Ionicons name="alert-circle" size={15} color={colors.danger} />
//           <Text style={styles.errorText}>{error}</Text>
//         </View>
//       ) : null}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   label: { fontSize: 14, fontWeight: '600', color: colors.text, marginBottom: 8 },
//   box: {
//     flexDirection: 'row', alignItems: 'center', height: 54, paddingHorizontal: 14,
//     backgroundColor: '#fff', borderRadius: radius.md, borderWidth: 1, borderColor: 'transparent',
//   },
//   boxError: { borderColor: colors.danger, backgroundColor: colors.dangerSoft },
//   input: { flex: 1, color: colors.text, fontSize: 15 },
//   errorRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 6 },
//   errorText: { color: colors.danger, fontSize: 12 },
// });



import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing, useTheme } from '@/theme';

type Props = TextInputProps & {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  error?: string;
  valid?: boolean;
  secure?: boolean;
};

export function Input({ label, icon, error, valid, secure, ...rest }: Props) {
  const { colors } = useTheme();
  const [hidden, setHidden] = useState(!!secure);
  return (
    <View style={{ marginBottom: spacing.md }}>
      <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
      <View
        style={[
          styles.box,
          { backgroundColor: colors.card },
          !!error && { borderColor: colors.danger, backgroundColor: colors.dangerSoft },
        ]}>
        <Ionicons name={icon} size={20} color={error ? colors.danger : colors.muted} style={{ marginRight: 10 }} />
        <TextInput
          style={[styles.input, { color: colors.text }]}
          placeholderTextColor={colors.muted}
          secureTextEntry={hidden}
          autoCapitalize="none"
          {...rest}
        />
        {secure ? (
          <Pressable onPress={() => setHidden(!hidden)} hitSlop={10}>
            <Ionicons name={hidden ? 'eye-outline' : 'eye-off-outline'} size={20} color={error ? colors.danger : colors.muted} />
          </Pressable>
        ) : valid ? (
          <Ionicons name="checkmark" size={20} color={colors.success} />
        ) : null}
      </View>
      {error ? (
        <View style={styles.errorRow}>
          <Ionicons name="alert-circle" size={15} color={colors.danger} />
          <Text style={{ color: colors.danger, fontSize: 12 }}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  box: {
    flexDirection: 'row', alignItems: 'center', height: 54, paddingHorizontal: 14,
    borderRadius: radius.md, borderWidth: 1, borderColor: 'transparent',
  },
  input: { flex: 1, fontSize: 15 },
  errorRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6, gap: 6 },
});