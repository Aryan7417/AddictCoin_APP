import React, { useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Screen } from '@/components/common/Screen';
import { Toggle } from '@/components/common/Toggle';
import { useAuthStore } from '@/store/authStore';
import { colors, typography } from '@/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

type RowProps = {
  icon: IconName; title: string; sub: string; right?: React.ReactNode; onPress?: () => void; last?: boolean;
};

function Row({ icon, title, sub, right, onPress, last }: RowProps) {
  return (
    <Pressable
      onPress={onPress}
      style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: last ? 0 : 1, borderBottomColor: '#F0EEF8' }}>
      <Ionicons name={icon} size={22} color={colors.primary} style={{ width: 38 }} />
      <View style={{ flex: 1 }}>
        <Text style={typography.title}>{title}</Text>
        <Text style={typography.small}>{sub}</Text>
      </View>
      {right ?? <Ionicons name="chevron-forward" size={18} color={colors.muted} />}
    </Pressable>
  );
}

const SectionLabel = ({ children }: { children: string }) => (
  <Text style={[typography.small, { fontWeight: '700', letterSpacing: 0.6, marginTop: 8, marginBottom: 10 }]}>{children}</Text>
);

export default function SettingsScreen() {
  const { user, logout } = useAuthStore();
  const [notifications, setNotifications] = useState(true);
  const soon = () => Alert.alert('Coming soon', 'This screen will be added next.');

  const onLogout = () => {
    logout();
    router.replace('/(auth)/welcome');
  };

  return (
    <Screen title="Settings" subtitle="Make AddictCoin yours.">
      {/* Profile card */}
      <Card style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View>
          <Text style={typography.h2}>{user?.name ?? 'Guest'}</Text>
          <Text style={typography.small}>{user?.email ?? ''}</Text>
          <Pressable onPress={soon}>
            <Text style={{ color: colors.primary, fontWeight: '700', fontSize: 12, marginTop: 4 }}>Edit profile</Text>
          </Pressable>
        </View>
        <Pressable onPress={soon} hitSlop={10}>
          <Ionicons name="create-outline" size={22} color={colors.primary} />
        </Pressable>
      </Card>

      <SectionLabel>PREFERENCES</SectionLabel>
      <Card>
        <Row icon="shield-checkmark-outline" title="App permissions" sub="Usage access & activity recognition" onPress={soon} />
        <Row icon="radio-button-on-outline" title="Challenge preferences" sub="2-hour challenge · daily reminder" onPress={soon} />
        <Row icon="notifications-outline" title="Notifications" sub="Rewards, reminders & milestones"
          right={<Toggle value={notifications} onChange={setNotifications} />} />
        <Row icon="sunny-outline" title="Appearance" sub="Choose your preferred theme" onPress={soon} last
          right={<View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
            <Text style={typography.body}>Light</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </View>} />
      </Card>

      <SectionLabel>PRIVACY & SUPPORT</SectionLabel>
      <Card>
        <Row icon="lock-closed-outline" title="Privacy & security" sub="Your data stays yours" onPress={soon} />
        <Row icon="help-circle-outline" title="Help & feedback" sub="We’re here for you" onPress={soon} last />
      </Card>

      <Button label="Log out" variant="outline" onPress={onLogout} style={{ marginTop: 4 }} />
      <Text style={[typography.small, { textAlign: 'center', marginTop: 16 }]}>
        Earn Your Screen Time{'\n'}Version 1.0.0 · Made for a more balanced you
      </Text>
    </Screen>
  );
}