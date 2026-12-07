import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '@/components/common/Header';
import { ThemeMode, useThemeStore } from '@/store/themeStore';
import { radius, spacing, typography, useTheme } from '@/theme';

const OPTIONS: { value: ThemeMode; label: string; sub: string; icon: React.ComponentProps<typeof Ionicons>['name'] }[] = [
  { value: 'light', label: 'Light', sub: 'Always use the light theme', icon: 'sunny-outline' },
  { value: 'dark', label: 'Dark', sub: 'Easier on the eyes at night', icon: 'moon-outline' },
  { value: 'system', label: 'System', sub: 'Match your phone setting', icon: 'phone-portrait-outline' },
];

export default function AppearanceScreen() {
  const { colors } = useTheme();
  const { mode, setMode } = useThemeStore();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ padding: spacing.lg }}>
        <Header />
        <Text style={[typography.h1, { color: colors.text }]}>Appearance</Text>
        <Text style={[typography.body, { color: colors.textSoft, marginTop: 4, marginBottom: 24 }]}>
          Choose your preferred theme.
        </Text>

        {OPTIONS.map((o) => {
          const selected = mode === o.value;
          return (
            <Pressable
              key={o.value}
              onPress={() => setMode(o.value)}
              style={{
                flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card,
                borderRadius: radius.lg, padding: 16, marginBottom: 12,
                borderWidth: 1.5, borderColor: selected ? colors.primary : 'transparent',
              }}>
              <Ionicons name={o.icon} size={22} color={colors.primary} style={{ width: 38 }} />
              <View style={{ flex: 1 }}>
                <Text style={[typography.title, { color: colors.text }]}>{o.label}</Text>
                <Text style={[typography.small, { color: colors.muted }]}>{o.sub}</Text>
              </View>
              {selected && <Ionicons name="checkmark-circle" size={22} color={colors.primary} />}
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}