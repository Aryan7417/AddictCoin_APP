// import React from 'react';
// import { Text, View } from 'react-native';
// import { router } from 'expo-router';
// import { Button } from '@/components/common/Button';
// import { Card } from '@/components/common/Card';
// import { IconBox, IconName } from '@/components/common/IconBox';
// import { ProgressBar } from '@/components/common/ProgressBar';
// import { Screen } from '@/components/common/Screen';
// import { colors, radius, typography } from '@/theme';

// // Those routes get created later (app/activities/*). Until then tapping shows "unmatched route".
// const go = (path: string) => router.push(path as any);

// type Challenge = {
//   title: string; sub: string; icon: IconName; reward: string;
//   cta: string; foot: string; route: string; primary?: boolean; bg?: string;
// };

// const CHALLENGES: Challenge[] = [
//   { title: 'Study Mode', sub: 'Earn coins while you study.', icon: 'book-outline', reward: '+50 coins', cta: 'Start focus', foot: '25 min focus session', route: '/activities/study-mode', primary: true, bg: '#E3F4EA' },
//   { title: 'Snake Game', sub: 'Play a little. Earn a little.', icon: 'game-controller-outline', reward: 'Up to 30', cta: 'Play now', foot: 'Your best score: 240', route: '/activities/snake-game', bg: '#FDEFE3' },
//   { title: 'Phone-Free Challenge', sub: 'Stay off your phone for 2 hours.', icon: 'phone-portrait-outline', reward: '+120 coins', cta: 'Take challenge', foot: '120 min of uninterrupted life', route: '/activities/phone-free' },
// ];

// export default function EarnScreen() {
//   return (
//     <Screen title="Earn coins" subtitle="Small habits. Real rewards.">
//       {/* Streak banner */}
//       <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primarySoft, borderRadius: radius.lg, padding: 16, marginBottom: 16 }}>
//         <IconBox icon="flame-outline" bg="#DDD5FA" />
//         <View style={{ marginLeft: 12 }}>
//           <Text style={typography.title}>You’re on a 5-day streak!</Text>
//           <Text style={typography.small}>A little progress, every single day.</Text>
//         </View>
//       </View>

//       {/* Step counter */}
//       <Card>
//         <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//           <IconBox icon="footsteps-outline" />
//           <View style={{ marginLeft: 12 }}>
//             <Text style={typography.title}>Step Counter</Text>
//             <Text style={typography.small}>Complete your daily step goal.</Text>
//           </View>
//         </View>
//         <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}>
//           <Text style={{ color: colors.primary, fontWeight: '700' }}>+80 coins</Text>
//           <Text style={typography.small}>6,240 / 8,000 steps</Text>
//         </View>
//         <ProgressBar value={6240} max={8000} />
//       </Card>

//       {CHALLENGES.map((c) => (
//         <Card key={c.title}>
//           <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//             <IconBox icon={c.icon} bg={c.bg} />
//             <View style={{ marginLeft: 12, flex: 1 }}>
//               <Text style={typography.title}>{c.title}</Text>
//               <Text style={typography.small}>{c.sub}</Text>
//             </View>
//           </View>
//           <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
//             <Text style={{ color: colors.primary, fontWeight: '700' }}>{c.reward}</Text>
//             <Button small label={c.cta} variant={c.primary ? 'primary' : 'soft'} onPress={() => go(c.route)} />
//           </View>
//           <Text style={[typography.small, { marginTop: 8 }]}>{c.foot}</Text>
//         </Card>
//       ))}
//     </Screen>
//   );
// }

import React from 'react';
import { Text, View } from 'react-native';
import { router } from 'expo-router';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { IconBox, IconName } from '@/components/common/IconBox';
import { ProgressBar } from '@/components/common/ProgressBar';
import { Screen } from '@/components/common/Screen';
import { radius, useTheme } from '@/theme';

// Ye routes baad mein bante hain (app/activities/*). Tab tak "unmatched route" dikhega.
const go = (path: string) => router.push(path as any);

type Challenge = {
  title: string; sub: string; icon: IconName; reward: string;
  cta: string; foot: string; route: string; primary?: boolean;
};

const CHALLENGES: Challenge[] = [
  { title: 'Study Mode', sub: 'Earn coins while you study.', icon: 'book-outline', reward: '+50 coins', cta: 'Start focus', foot: '25 min focus session', route: '/activities/study-mode', primary: true },
  { title: 'Snake Game', sub: 'Play a little. Earn a little.', icon: 'game-controller-outline', reward: 'Up to 30', cta: 'Play now', foot: 'Your best score: 240', route: '/activities/snake-game' },
  { title: 'Phone-Free Challenge', sub: 'Stay off your phone for 2 hours.', icon: 'phone-portrait-outline', reward: '+120 coins', cta: 'Take challenge', foot: '120 min of uninterrupted life', route: '/activities/phone-free' },
];

export default function EarnScreen() {
  const { colors, type } = useTheme();
  return (
    <Screen title="Earn coins" subtitle="Small habits. Real rewards.">
      <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.primarySoft, borderRadius: radius.lg, padding: 16, marginBottom: 16 }}>
        <IconBox icon="flame-outline" bg={colors.border} />
        <View style={{ marginLeft: 12 }}>
          <Text style={type.title}>You’re on a 5-day streak!</Text>
          <Text style={type.small}>A little progress, every single day.</Text>
        </View>
      </View>

      <Card>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <IconBox icon="footsteps-outline" />
          <View style={{ marginLeft: 12 }}>
            <Text style={type.title}>Step Counter</Text>
            <Text style={type.small}>Complete your daily step goal.</Text>
          </View>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 16 }}>
          <Text style={{ color: colors.primary, fontWeight: '700' }}>+80 coins</Text>
          <Text style={type.small}>6,240 / 8,000 steps</Text>
        </View>
        <ProgressBar value={6240} max={8000} />
      </Card>

      {CHALLENGES.map((c) => (
        <Card key={c.title}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <IconBox icon={c.icon} />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={type.title}>{c.title}</Text>
              <Text style={type.small}>{c.sub}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16 }}>
            <Text style={{ color: colors.primary, fontWeight: '700' }}>{c.reward}</Text>
            <Button small label={c.cta} variant={c.primary ? 'primary' : 'soft'} onPress={() => go(c.route)} />
          </View>
          <Text style={[type.small, { marginTop: 8 }]}>{c.foot}</Text>
        </Card>
      ))}
    </Screen>
  );
}