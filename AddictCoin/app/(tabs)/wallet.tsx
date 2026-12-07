// import React, { useState } from 'react';
// import { Pressable, Text, View } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { Card } from '@/components/common/Card';
// import { IconBox } from '@/components/common/IconBox';
// import { Screen } from '@/components/common/Screen';
// import { useWalletStore } from '@/store/walletStore';
// import { colors, radius, typography } from '@/theme';

// const FILTERS = ['All activity', 'Earned', 'Spent'] as const;
// type Filter = (typeof FILTERS)[number];

// export default function WalletScreen() {
//   const { balance, totalEarned, totalSpent, transactions } = useWalletStore();
//   const [filter, setFilter] = useState<Filter>('All activity');

//   const list = transactions.filter((t) => filter === 'All activity' || (filter === 'Earned' ? t.amount > 0 : t.amount < 0));
//   const days = Array.from(new Set(list.map((t) => t.day)));

//   return (
//     <Screen title="Wallet" subtitle="Every coin tells a story.">
//       {/* Wallet card */}
//       <View style={{ backgroundColor: colors.hero, borderRadius: radius.lg, padding: 20, marginBottom: 24 }}>
//         <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
//           <Text style={{ fontSize: 12, fontWeight: '700', color: colors.text, opacity: 0.75, letterSpacing: 0.5 }}>ADDICTCOIN WALLET</Text>
//           <Ionicons name="logo-bitcoin" size={22} color={colors.text} />
//         </View>
//         <Text style={{ fontSize: 48, fontWeight: '800', color: colors.text, marginVertical: 8 }}>
//           {balance.toLocaleString()} <Text style={{ fontSize: 15, fontWeight: '500' }}>available coins</Text>
//         </Text>
//         <View style={{ height: 1, backgroundColor: 'rgba(31,27,51,0.15)', marginVertical: 8 }} />
//         <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
//           <View>
//             <Text style={typography.h2}>{totalEarned.toLocaleString()}</Text>
//             <Text style={{ color: colors.text, fontSize: 12 }}>Total earned</Text>
//           </View>
//           <View style={{ alignItems: 'flex-start', width: 120 }}>
//             <Text style={typography.h2}>{totalSpent.toLocaleString()}</Text>
//             <Text style={{ color: colors.text, fontSize: 12 }}>Total spent</Text>
//           </View>
//         </View>
//       </View>

//       <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
//         <Text style={typography.h2}>Transactions</Text>
//         <Text style={typography.small}>August 2025</Text>
//       </View>

//       {/* Filter tabs */}
//       <View style={{ flexDirection: 'row', gap: 8, marginBottom: 14 }}>
//         {FILTERS.map((f) => (
//           <Pressable
//             key={f}
//             onPress={() => setFilter(f)}
//             style={{ paddingHorizontal: 18, paddingVertical: 10, borderRadius: radius.pill, backgroundColor: filter === f ? colors.primary : '#fff' }}>
//             <Text style={{ color: filter === f ? '#fff' : colors.primary, fontWeight: '600' }}>{f}</Text>
//           </Pressable>
//         ))}
//       </View>

//       {/* Transaction list */}
//       <Card>
//         {list.length === 0 ? (
//           <Text style={[typography.body, { textAlign: 'center', paddingVertical: 24 }]}>No transactions yet.</Text>
//         ) : (
//           days.map((day) => (
//             <View key={day}>
//               <Text style={[typography.small, { fontWeight: '700', letterSpacing: 0.4, marginVertical: 10 }]}>{day}</Text>
//               {list.filter((t) => t.day === day).map((t) => (
//                 <View key={t.id} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
//                   <IconBox icon={t.icon} size={42} bg={t.amount < 0 ? '#F0EFF5' : colors.primarySoft} color={t.amount < 0 ? colors.muted : colors.primary} />
//                   <View style={{ flex: 1, marginLeft: 12 }}>
//                     <Text style={typography.title}>{t.title}</Text>
//                     <Text style={typography.small}>{t.sub}</Text>
//                   </View>
//                   <View style={{ alignItems: 'flex-end' }}>
//                     <Text style={{ fontSize: 17, fontWeight: '800', color: t.amount > 0 ? colors.success : colors.text }}>
//                       {t.amount > 0 ? '+' : '−'}{Math.abs(t.amount)}
//                     </Text>
//                     <Text style={typography.small}>coins</Text>
//                   </View>
//                 </View>
//               ))}
//             </View>
//           ))
//         )}
//       </Card>
//     </Screen>
//   );
// }



import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '@/components/common/Card';
import { IconBox } from '@/components/common/IconBox';
import { Screen } from '@/components/common/Screen';
import { useWalletStore } from '@/store/walletStore';
import { radius, useTheme } from '@/theme';

const FILTERS = ['All activity', 'Earned', 'Spent'] as const;
type Filter = (typeof FILTERS)[number];

export default function WalletScreen() {
  const { colors, type, isDark } = useTheme();
  const { balance, totalEarned, totalSpent, transactions } = useWalletStore();
  const [filter, setFilter] = useState<Filter>('All activity');

  const list = transactions.filter((t) => filter === 'All activity' || (filter === 'Earned' ? t.amount > 0 : t.amount < 0));
  const days = Array.from(new Set(list.map((t) => t.day)));
  const line = 'rgba(128,128,160,0.35)';

  return (
    <Screen title="Wallet" subtitle="Every coin tells a story.">
      <View style={{ backgroundColor: colors.hero, borderRadius: radius.lg, padding: 20, marginBottom: 24 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ fontSize: 12, fontWeight: '700', color: colors.text, opacity: 0.8, letterSpacing: 0.5 }}>ADDICTCOIN WALLET</Text>
          <Ionicons name="logo-bitcoin" size={22} color={colors.text} />
        </View>
        <Text style={{ fontSize: 48, fontWeight: '800', color: colors.text, marginVertical: 8 }}>
          {balance.toLocaleString()} <Text style={{ fontSize: 15, fontWeight: '500' }}>available coins</Text>
        </Text>
        <View style={{ height: 1, backgroundColor: line, marginVertical: 8 }} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View>
            <Text style={type.h2}>{totalEarned.toLocaleString()}</Text>
            <Text style={{ color: colors.text, fontSize: 12 }}>Total earned</Text>
          </View>
          <View style={{ alignItems: 'flex-start', width: 120 }}>
            <Text style={type.h2}>{totalSpent.toLocaleString()}</Text>
            <Text style={{ color: colors.text, fontSize: 12 }}>Total spent</Text>
          </View>
        </View>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <Text style={type.h2}>Transactions</Text>
        <Text style={type.small}>August 2025</Text>
      </View>

      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 14 }}>
        {FILTERS.map((f) => {
          const on = filter === f;
          return (
            <Pressable
              key={f}
              onPress={() => setFilter(f)}
              style={{ paddingHorizontal: 18, paddingVertical: 10, borderRadius: radius.pill, backgroundColor: on ? colors.primary : colors.card }}>
              <Text style={{ color: on ? (isDark ? '#14111F' : '#fff') : colors.primary, fontWeight: '600' }}>{f}</Text>
            </Pressable>
          );
        })}
      </View>

      <Card>
        {list.length === 0 ? (
          <Text style={[type.body, { textAlign: 'center', paddingVertical: 24 }]}>No transactions yet.</Text>
        ) : (
          days.map((day) => (
            <View key={day}>
              <Text style={[type.small, { fontWeight: '700', letterSpacing: 0.4, marginVertical: 10 }]}>{day}</Text>
              {list.filter((t) => t.day === day).map((t) => (
                <View key={t.id} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
                  <IconBox
                    icon={t.icon}
                    size={42}
                    bg={t.amount < 0 ? colors.neutralSoft : colors.primarySoft}
                    color={t.amount < 0 ? colors.muted : colors.primary}
                  />
                  <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={type.title}>{t.title}</Text>
                    <Text style={type.small}>{t.sub}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={{ fontSize: 17, fontWeight: '800', color: t.amount > 0 ? colors.success : colors.text }}>
                      {t.amount > 0 ? '+' : '−'}{Math.abs(t.amount)}
                    </Text>
                    <Text style={type.small}>coins</Text>
                  </View>
                </View>
              ))}
            </View>
          ))
        )}
      </Card>
    </Screen>
  );
}