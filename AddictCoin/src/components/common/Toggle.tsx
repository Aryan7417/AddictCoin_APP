// import React from 'react';
// import { Switch } from 'react-native';
// import { colors } from '@/theme';

// export function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
//   return (
//     <Switch
//       value={value}
//       onValueChange={onChange}
//       trackColor={{ false: '#E1DEEE', true: colors.primary }}
//       thumbColor="#fff"
//     />
//   );
// }


import React from 'react';
import { Switch } from 'react-native';
import { useTheme } from '@/theme';

export function Toggle({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) {
  const { colors } = useTheme();
  return (
    <Switch
      value={value}
      onValueChange={onChange}
      trackColor={{ false: colors.trackOff, true: colors.primary }}
      thumbColor="#fff"
    />
  );
}