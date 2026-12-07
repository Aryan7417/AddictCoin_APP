// import React from 'react';
// import { Text, View } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { Button } from '@/components/common/Button';
// import { Card } from '@/components/common/Card';
// import { IconBox } from '@/components/common/IconBox';
// import { Screen } from '@/components/common/Screen';
// import { Toggle } from '@/components/common/Toggle';
// import { useAppStore } from '@/store/appStore';
// import { colors, radius, typography } from '@/theme';

// export default function AppsScreen() {
//   const { apps, toggleApp } = useAppStore();
//   const active = apps.filter((a) => a.enabled);
//   const minutes = active.reduce((n, a) => n + a.minutesToday, 0);
//   const spent = active.reduce((n, a) => n + a.spentToday, 0);

//   return (
//     <Screen title="Your apps" subtitle="Make screen time intentional.">
//       {/* Summary */}
//       <View style={{ backgroundColor: colors.primarySoft, borderRadius: radius.lg, padding: 20, flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 }}>
//         <View>
//           <Text style={{ fontSize: 26, fontWeight: '800', color: colors.primary }}>{minutes} min</Text>
//           <Text style={typography.small}>Managed screen time today</Text>
//         </View>
//         <View style={{ alignItems: 'flex-end' }}>
//           <Text style={{ fontSize: 26, fontWeight: '800', color: colors.primary }}>{spent} coins</Text>
//           <Text style={typography.small}>Spent today</Text>
//         </View>
//       </View>

//       <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
//         <Text style={typography.h2}>Your app limits</Text>
//         <Text style={typography.small}>{active.length} active · {apps.length - active.length} paused</Text>
//       </View>

//       {apps.map((a) => (
//         <Card key={a.id}>
//           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//             <IconBox icon={a.icon} color={a.iconColor} bg={a.iconBg} />
//             <View style={{ marginLeft: 12, flex: 1 }}>
//               <Text style={typography.title}>{a.name}</Text>
//               <Text style={typography.small}>{a.minutesToday ? `${a.minutesToday} min today` : 'No usage today'}</Text>
//             </View>
//             <Toggle value={a.enabled} onChange={() => toggleApp(a.id)} />
//           </View>
//           <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 }}>
//             <Text style={{ color: colors.primary, fontWeight: '600', fontSize: 13 }}>
//               {a.rate} {a.rate === 1 ? 'coin' : 'coins'} / min
//             </Text>
//             <Text style={typography.small}>{a.enabled ? `${a.spentToday} coins spent` : 'Charging paused'}</Text>
//           </View>
//         </Card>
//       ))}

//       <Button label="+  Add app" variant="outline" onPress={() => router.push('/app-management/select-apps' as any)} />

//       <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 16 }}>
//         <Ionicons name="information-circle-outline" size={18} color={colors.muted} />
//         <Text style={typography.small}>Coins are charged only while an enabled app is open.</Text>
//       </View>
//     </Screen>
//   );
// }


import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { IconBox } from '@/components/common/IconBox';
import { Screen } from '@/components/common/Screen';
import { Toggle } from '@/components/common/Toggle';
import { useAppStore } from '@/store/appStore';
import { radius, useTheme } from '@/theme';

export default function AppsScreen() {
  const { colors, type } = useTheme();
  const { apps, toggleApp } = useAppStore();
  const active = apps.filter((a) => a.enabled);
  const minutes = active.reduce((n, a) => n + a.minutesToday, 0);
  const spent = active.reduce((n, a) => n + a.spentToday, 0);

  return (
    <Screen title="Your apps" subtitle="Make screen time intentional.">
      <View style={{ backgroundColor: colors.primarySoft, borderRadius: radius.lg, padding: 20, flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 }}>
        <View>
          <Text style={{ fontSize: 26, fontWeight: '800', color: colors.primary }}>{minutes} min</Text>
          <Text style={type.small}>Managed screen time today</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{ fontSize: 26, fontWeight: '800', color: colors.primary }}>{spent} coins</Text>
          <Text style={type.small}>Spent today</Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <Text style={type.h2}>Your app limits</Text>
        <Text style={type.small}>{active.length} active · {apps.length - active.length} paused</Text>
      </View>

      {apps.map((a) => (
        <Card key={a.id}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <IconBox icon={a.icon} color={a.iconColor} bg={a.iconBg} />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={type.title}>{a.name}</Text>
              <Text style={type.small}>{a.minutesToday ? `${a.minutesToday} min today` : 'No usage today'}</Text>
            </View>
            <Toggle value={a.enabled} onChange={() => toggleApp(a.id)} />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 }}>
            <Text style={{ color: colors.primary, fontWeight: '600', fontSize: 13 }}>
              {a.rate} {a.rate === 1 ? 'coin' : 'coins'} / min
            </Text>
            <Text style={type.small}>{a.enabled ? `${a.spentToday} coins spent` : 'Charging paused'}</Text>
          </View>
        </Card>
      ))}

      <Button label="+  Add app" variant="outline" onPress={() => router.push('/app-management/select-apps' as any)} />

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 16 }}>
        <Ionicons name="information-circle-outline" size={18} color={colors.muted} />
        <Text style={type.small}>Coins are charged only while an enabled app is open.</Text>
      </View>
    </Screen>
  );
}