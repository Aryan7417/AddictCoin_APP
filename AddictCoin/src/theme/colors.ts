export const lightColors = {
  bg: '#F7F6FD',
  card: '#FFFFFF',
  primary: '#5E4AB0',
  primarySoft: '#EDE9FC',
  hero: '#A99BF2',
  text: '#1F1B33',
  textSoft: '#4A4666',
  muted: '#7A7690',
  border: '#D9D3F2',
  divider: '#F0EEF8',
  neutralSoft: '#F0EFF5',
  trackOff: '#E1DEEE',
  success: '#2E8B57',
  successSoft: '#E3F4EA',
  danger: '#C23B5A',
  dangerSoft: '#FDF1F4',
  frosted: 'rgba(255,255,255,0.93)',
};

export const darkColors: typeof lightColors = {
  bg: '#14111F',
  card: '#1F1B33',
  primary: '#9D8CF0',
  primarySoft: '#2A2445',
  hero: '#6F5FC4',
  text: '#F2F0FA',
  textSoft: '#C9C5DC',
  muted: '#A09CB5',
  border: '#3A3457',
  divider: '#2D2848',
  neutralSoft: '#2A2445',
  trackOff: '#3A3457',
  success: '#5CC98A',
  successSoft: '#1E3A2B',
  danger: '#F07A93',
  dangerSoft: '#3A1F29',
  frosted: 'rgba(31,27,51,0.93)',
};


export const colors = lightColors;
export type AppColors = typeof lightColors;