import { useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { useThemeStore } from '@/store/themeStore';
import { darkColors, lightColors } from './colors';
import { makeTypography } from './typography';

export function useTheme() {
  const mode = useThemeStore((s) => s.mode);
  const system = useColorScheme();
  const isDark = mode === 'system' ? system === 'dark' : mode === 'dark';
  const colors = isDark ? darkColors : lightColors;
  const type = useMemo(() => makeTypography(colors), [isDark]);
  return { colors, type, isDark, mode };
}