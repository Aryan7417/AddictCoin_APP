// import React from 'react';
// import { ActivityIndicator, Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';
// import { colors, radius } from '@/theme';


// type Props = {
//   label: string;
//   onPress?: () => void;
//   variant?: 'primary' | 'outline' | 'soft';
//   loading?: boolean;
//   disabled?: boolean;
//   small?: boolean;
//   style?: StyleProp<ViewStyle>;
// };


// export function Button({ label, onPress, variant = 'primary', loading, disabled, small, style }: Props) {
//   const isPrimary = variant === 'primary';

//   return (
//     <Pressable
//       onPress={onPress}
//       disabled={disabled || loading}
//       accessibilityRole="button"
//       style={({ pressed }) => [
//         styles.base,
//         small && styles.small,
//         variant === 'primary' && { backgroundColor: colors.primary },
//         variant === 'soft' && { backgroundColor: colors.primarySoft },
//         variant === 'outline' && { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.border },
//         (pressed || disabled) && { opacity: 0.8 },
//         style,
//       ]}>
//       {loading ? (
//         <ActivityIndicator color={isPrimary ? '#fff' : colors.primary} />
//       ) : (
//         <Text style={[styles.text, !isPrimary && { color: colors.primary }, small && { fontSize: 13 }]}>{label}</Text>
//       )}
//     </Pressable>
//   );
// }

// const styles = StyleSheet.create({
//   base: { height: 54, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
//   small: { height: 38, paddingHorizontal: 18, borderRadius: radius.sm },
//   text: { color: '#fff', fontSize: 16, fontWeight: '700' },
// });


import React from 'react';
import { ActivityIndicator, Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';
import { radius, useTheme } from '@/theme';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'outline' | 'soft';
  loading?: boolean;
  disabled?: boolean;
  small?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Button({ label, onPress, variant = 'primary', loading, disabled, small, style }: Props) {
  const { colors, isDark } = useTheme();
  const isPrimary = variant === 'primary';
  // Dark mode mein primary light purple hota hai, isliye uske upar dark text
  const primaryText = isDark ? '#14111F' : '#fff';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        small && styles.small,
        variant === 'primary' && { backgroundColor: colors.primary },
        variant === 'soft' && { backgroundColor: colors.primarySoft },
        variant === 'outline' && { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
        (pressed || disabled) && { opacity: 0.8 },
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={isPrimary ? primaryText : colors.primary} />
      ) : (
        <Text style={[styles.text, { color: isPrimary ? primaryText : colors.primary }, small && { fontSize: 13 }]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { height: 54, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  small: { height: 38, paddingHorizontal: 18, borderRadius: radius.sm },
  text: { fontSize: 16, fontWeight: '700' },
});