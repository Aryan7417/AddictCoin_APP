// import React from 'react';
// import { Pressable, Text, View } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { Card } from '@/components/common/Card';
// import { Screen } from '@/components/common/Screen';
// import { useAuthStore } from '@/store/authStore';
// import { useWalletStore } from '@/store/walletStore';
// import { colors, radius, typography } from '@/theme';



// const WEEK = [30, 45, 25, 55, 42, 70, 85]; // MOCK coins/day (Mon..Sun)
// const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];


// const TILES: { title: string; sub: string; icon: React.ComponentProps<typeof Ionicons>['name'] }[] = [
//   { title: 'Step Counter', sub: '6,240 / 8,000 steps', icon: 'footsteps-outline' },
//   { title: 'Study Mode', sub: '25 min to focus', icon: 'book-outline' },
//   { title: 'Snake Game', sub: 'Play. Pause. Earn.', icon: 'game-controller-outline' },
//   { title: 'Phone-Free', sub: 'Your next challenge', icon: 'phone-portrait-outline' },
// ];


// function greeting() {
//   const h = new Date().getHours();
//   return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
// }


// export default function HomeScreen() {
//   const user = useAuthStore((s) => s.user);
//   const balance = useWalletStore((s) => s.balance);
//   const max = Math.max(...WEEK);


//     return (
//     <Screen>
//       {/* Greeting row */}
//       <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
//         <View>
//           <Text style={typography.h2}>{greeting()}, {user?.name.split(' ')[0] ?? 'there'}</Text>
//           <Text style={typography.body}>AddictCoin · Your focus, rewarded.</Text>
//         </View>
//         <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
//           <Ionicons name="notifications-outline" size={22} color={colors.text} />
//         </View>
//       </View>

//       {/* Balance card */}
//       <View style={{ backgroundColor: colors.hero, borderRadius: radius.lg, padding: 20, marginBottom: 16 }}>
//         <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
//           <Text style={{ fontSize: 12, fontWeight: '600', color: colors.text, opacity: 0.75, letterSpacing: 0.5 }}>TOTAL AVAILABLE COINS</Text>
//           <Ionicons name="logo-bitcoin" size={22} color={colors.text} />
//         </View>
//         <Text style={{ fontSize: 48, fontWeight: '800', color: colors.text, marginVertical: 8 }}>
//           {balance.toLocaleString()} <Text style={{ fontSize: 16, fontWeight: '500' }}>coins</Text>
//         </Text>
//         <View style={{ height: 1, backgroundColor: 'rgba(31,27,51,0.15)', marginVertical: 8 }} />
//         <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
//           <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
//             <Ionicons name="trending-up" size={16} color={colors.text} />
//             <Text style={{ color: colors.text, fontSize: 13 }}>+180 earned today</Text>
//           </View>
//           <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
//             <Ionicons name="trending-down" size={16} color={colors.text} />
//             <Text style={{ color: colors.text, fontSize: 13 }}>−60 spent today</Text>
//           </View>
//         </View>
//       </View>

//       {/* Weekly activity */}
//       <Card>
//         <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
//           <Text style={typography.title}>Weekly activity</Text>
//           <View style={{ backgroundColor: colors.successSoft, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 }}>
//             <Text style={{ color: colors.success, fontWeight: '700', fontSize: 12 }}>↑ 18%</Text>
//           </View>
//         </View>
//         <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 125, marginTop: 18 }}>
//           {WEEK.map((v, i) => (
//             <View key={i} style={{ alignItems: 'center', width: 36 }}>
//               <View style={{ width: 36, height: (v / max) * 100, borderRadius: 6, backgroundColor: i === WEEK.length - 1 ? colors.hero : colors.primarySoft }} />
//               <Text style={[typography.small, { marginTop: 8 }]}>{DAYS[i]}</Text>
//             </View>
//           ))}
//         </View>
//         <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
//           <Text style={typography.small}>18–24 August</Text>
//           <Text style={{ color: colors.primary, fontSize: 12, fontWeight: '600' }}>788 coins earned</Text>
//         </View>
//       </Card>

//       {/* Time well spent */}
//       <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 8 }}>
//         <Text style={typography.h2}>Time well spent</Text>
//         <Pressable onPress={() => router.push('/(tabs)/earn')}>
//           <Text style={{ color: colors.primary, fontWeight: '600' }}>View all</Text>
//         </Pressable>
//       </View>
//       <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
//         {TILES.map((t) => (
//           <Pressable key={t.title} onPress={() => router.push('/(tabs)/earn')} style={{ width: '48.5%', marginBottom: 12 }}>
//             <Card style={{ marginBottom: 0, minHeight: 112 }}>
//               <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
//                 <Ionicons name={t.icon} size={24} color={colors.primary} />
//                 <Ionicons name="chevron-forward" size={16} color={colors.muted} />
//               </View>
//               <Text style={[typography.title, { marginTop: 18 }]}>{t.title}</Text>
//               <Text style={typography.small}>{t.sub}</Text>
//             </Card>
//           </Pressable>
//         ))}
//       </View>
//     </Screen>
//   );
// }


import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Card } from '@/components/common/Card';
import { Screen } from '@/components/common/Screen';
import { useAuthStore } from '@/store/authStore';
import { useWalletStore } from '@/store/walletStore';
import { radius, useTheme } from '@/theme';

const WEEK = [30, 45, 25, 55, 42, 70, 85]; // MOCK coins/day (Mon..Sun)
const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const TILES: { title: string; sub: string; icon: React.ComponentProps<typeof Ionicons>['name'] }[] = [
  { title: 'Step Counter', sub: '6,240 / 8,000 steps', icon: 'footsteps-outline' },
  { title: 'Study Mode', sub: '25 min to focus', icon: 'book-outline' },
  { title: 'Snake Game', sub: 'Play. Pause. Earn.', icon: 'game-controller-outline' },
  { title: 'Phone-Free', sub: 'Your next challenge', icon: 'phone-portrait-outline' },
];

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

export default function HomeScreen() {
  const { colors, type } = useTheme();
  const user = useAuthStore((s) => s.user);
  const balance = useWalletStore((s) => s.balance);
  const max = Math.max(...WEEK);
  const line = 'rgba(128,128,160,0.35)';

  return (
    <Screen>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <View>
          <Text style={type.h2}>{greeting()}, {user?.name.split(' ')[0] ?? 'there'}</Text>
          <Text style={type.body}>AddictCoin · Your focus, rewarded.</Text>
        </View>
        <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="notifications-outline" size={22} color={colors.text} />
        </View>
      </View>

      <View style={{ backgroundColor: colors.hero, borderRadius: radius.lg, padding: 20, marginBottom: 16 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 12, fontWeight: '600', color: colors.text, opacity: 0.8, letterSpacing: 0.5 }}>TOTAL AVAILABLE COINS</Text>
          <Ionicons name="logo-bitcoin" size={22} color={colors.text} />
        </View>
        <Text style={{ fontSize: 48, fontWeight: '800', color: colors.text, marginVertical: 8 }}>
          {balance.toLocaleString()} <Text style={{ fontSize: 16, fontWeight: '500' }}>coins</Text>
        </Text>
        <View style={{ height: 1, backgroundColor: line, marginVertical: 8 }} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Ionicons name="trending-up" size={16} color={colors.text} />
            <Text style={{ color: colors.text, fontSize: 13 }}>+180 earned today</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Ionicons name="trending-down" size={16} color={colors.text} />
            <Text style={{ color: colors.text, fontSize: 13 }}>−60 spent today</Text>
          </View>
        </View>
      </View>

      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={type.title}>Weekly activity</Text>
          <View style={{ backgroundColor: colors.successSoft, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 }}>
            <Text style={{ color: colors.success, fontWeight: '700', fontSize: 12 }}>↑ 18%</Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 125, marginTop: 18 }}>
          {WEEK.map((v, i) => (
            <View key={i} style={{ alignItems: 'center', width: 36 }}>
              <View style={{ width: 36, height: (v / max) * 100, borderRadius: 6, backgroundColor: i === WEEK.length - 1 ? colors.hero : colors.primarySoft }} />
              <Text style={[type.small, { marginTop: 8 }]}>{DAYS[i]}</Text>
            </View>
          ))}
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
          <Text style={type.small}>18–24 August</Text>
          <Text style={{ color: colors.primary, fontSize: 12, fontWeight: '600' }}>788 coins earned</Text>
        </View>
      </Card>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 8 }}>
        <Text style={type.h2}>Time well spent</Text>
        <Pressable onPress={() => router.push('/(tabs)/earn')}>
          <Text style={{ color: colors.primary, fontWeight: '600' }}>View all</Text>
        </Pressable>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
        {TILES.map((t) => (
          <Pressable key={t.title} onPress={() => router.push('/(tabs)/earn')} style={{ width: '48.5%', marginBottom: 12 }}>
            <Card style={{ marginBottom: 0, minHeight: 112 }}>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Ionicons name={t.icon} size={24} color={colors.primary} />
                <Ionicons name="chevron-forward" size={16} color={colors.muted} />
              </View>
              <Text style={[type.title, { marginTop: 18 }]}>{t.title}</Text>
              <Text style={type.small}>{t.sub}</Text>
            </Card>
          </Pressable>
        ))}
      </View>
    </Screen>
  );
}