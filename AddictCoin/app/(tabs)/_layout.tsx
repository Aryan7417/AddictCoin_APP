// import React from 'react';
// import { View } from 'react-native';
// import { Tabs } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { colors } from '@/theme';


// type IconName = React.ComponentProps<typeof Ionicons>['name'];


// const TABS: { name: string; title: string; icon: IconName; iconActive: IconName }[] = [
//   { name: 'index', title: 'Home', icon: 'home-outline', iconActive: 'home' },
//   { name: 'earn', title: 'Earn', icon: 'flash-outline', iconActive: 'flash' },
//   { name: 'apps', title: 'Apps', icon: 'grid-outline', iconActive: 'grid' },
//   { name: 'wallet', title: 'Wallet', icon: 'wallet-outline', iconActive: 'wallet' },
//   { name: 'profile', title: 'Settings', icon: 'settings-outline', iconActive: 'settings' },
// ];


// export default function TabsLayout() {
//     return(
//          <Tabs
//       screenOptions={{
//         headerShown: false,
//         tabBarActiveTintColor: colors.primary,
//         tabBarInactiveTintColor: colors.muted,
//         tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
//         tabBarStyle: { height: 74, paddingTop: 8, paddingBottom: 12, backgroundColor: '#fff', borderTopWidth: 0 },
//         sceneStyle: { backgroundColor: colors.bg },
//       }}>
//       {TABS.map((t) => (
//         <Tabs.Screen
//           key={t.name}
//           name={t.name}
//           options={{
//             title: t.title,
//             tabBarIcon: ({ focused, color }) => (
//               <View
//                 style={{
//                   width: 56, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center',
//                   backgroundColor: focused ? colors.primarySoft : 'transparent',
//                 }}>
//                 <Ionicons name={focused ? t.iconActive : t.icon} size={22} color={color} />
//               </View>
//             ),
//           }}
//         />
//       ))}
//     </Tabs>
//     )
// }


import React from 'react';
import { View } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

const TABS: { name: string; title: string; icon: IconName; iconActive: IconName }[] = [
  { name: 'index', title: 'Home', icon: 'home-outline', iconActive: 'home' },
  { name: 'earn', title: 'Earn', icon: 'flash-outline', iconActive: 'flash' },
  { name: 'apps', title: 'Apps', icon: 'grid-outline', iconActive: 'grid' },
  { name: 'wallet', title: 'Wallet', icon: 'wallet-outline', iconActive: 'wallet' },
  { name: 'profile', title: 'Settings', icon: 'settings-outline', iconActive: 'settings' },
];

export default function TabsLayout() {
  const { colors } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: { fontSize: 12, fontWeight: '600' },
        tabBarStyle: { height: 74, paddingTop: 8, paddingBottom: 12, backgroundColor: colors.card, borderTopWidth: 0 },
        sceneStyle: { backgroundColor: colors.bg },
      }}>
      {TABS.map((t) => (
        <Tabs.Screen
          key={t.name}
          name={t.name}
          options={{
            title: t.title,
            tabBarIcon: ({ focused, color }) => (
              <View
                style={{
                  width: 56, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center',
                  backgroundColor: focused ? colors.primarySoft : 'transparent',
                }}>
                <Ionicons name={focused ? t.iconActive : t.icon} size={22} color={color} />
              </View>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}