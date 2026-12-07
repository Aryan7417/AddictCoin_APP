import React from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '@/store/themeStore';
import { radius, typography, useTheme } from '@/theme';

type Props = { visible: boolean; onClose: () => void };

const OPTIONS = [
  { value: 'light', label: 'Light', icon: 'sunny-outline' },
  { value: 'dark', label: 'Dark', icon: 'moon-outline' },
] as const;

export function ThemeModal({ visible, onClose }: Props) {
  const { colors, isDark } = useTheme();
  const setMode = useThemeStore((s) => s.setMode);
  const current = isDark ? 'dark' : 'light';

  const choose = (value: 'light' | 'dark') => {
    setMode(value);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      {/* Bahar dabane par band ho jayega */}
      <Pressable
        onPress={onClose}
        style={{ flex: 1, backgroundColor: 'rgba(20,17,31,0.5)', justifyContent: 'center', padding: 24 }}>
        {/* Andar dabane par band nahi hoga */}
        <Pressable
          onPress={() => {}}
          style={{ backgroundColor: colors.card, borderRadius: radius.lg + 6, padding: 20 }}>
          <Text style={[typography.h2, { color: colors.text }]}>Choose theme</Text>
          <Text style={[typography.small, { color: colors.muted, marginTop: 4, marginBottom: 16 }]}>
            Pick how AddictCoin looks.
          </Text>

          {OPTIONS.map((o) => {
            const selected = current === o.value;
            return (
              <Pressable
                key={o.value}
                onPress={() => choose(o.value)}
                style={{
                  flexDirection: 'row', alignItems: 'center', padding: 14, marginBottom: 10,
                  borderRadius: radius.md, borderWidth: 1.5,
                  borderColor: selected ? colors.primary : colors.border,
                  backgroundColor: selected ? colors.primarySoft : 'transparent',
                }}>
                <Ionicons name={o.icon} size={22} color={colors.primary} style={{ width: 36 }} />
                <Text style={[typography.title, { color: colors.text, flex: 1 }]}>{o.label}</Text>
                {selected && <Ionicons name="checkmark-circle" size={22} color={colors.primary} />}
              </Pressable>
            );
          })}
        </Pressable>
      </Pressable>
    </Modal>
  );
}