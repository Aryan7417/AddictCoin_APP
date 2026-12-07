import { AppColors, lightColors } from './colors';

export const makeTypography = (c: AppColors) => ({
  h1: { fontSize: 30, fontWeight: '800' as const, color: c.text },
  h2: { fontSize: 22, fontWeight: '700' as const, color: c.text },
  title: { fontSize: 16, fontWeight: '700' as const, color: c.text },
  body: { fontSize: 14, color: c.muted },
  small: { fontSize: 12, color: c.muted },
});


export const typography = makeTypography(lightColors);