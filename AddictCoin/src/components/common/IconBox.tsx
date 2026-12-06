
import React from 'react';
import { View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '@/theme';

export type IconName = React.ComponentProps<typeof Ionicons>['name'];

type Props = { icon: IconName; bg?: string; color?: string; size?: number };

export function IconBox({ icon, bg = colors.primarySoft, color = colors.primary, size = 46 }: Props) {
  return (
    <View style={{ width: size, height: size, borderRadius: radius.md, backgroundColor: bg, alignItems: 'center', justifyContent: 'center' }}>
      <Ionicons name={icon} size={size * 0.48} color={color} />
    </View>
  );
}