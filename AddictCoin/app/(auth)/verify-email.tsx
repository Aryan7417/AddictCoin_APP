import React, { useEffect, useState } from 'react';
import { Linking, Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/common/Button';
import { Header } from '@/components/common/Header';
import { colors, radius, spacing, typography } from '@/theme';

const RESEND_SECONDS = 30;

export default function VerifyEmailScreen() {

     const { email } = useLocalSearchParams<{ email?: string }>();
  const [cooldown, setCooldown] = useState(0);
  const [sent, setSent] = useState(false);


  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

   const onResend = async () => {
    if (cooldown > 0) return;
    setSent(true);
    setCooldown(RESEND_SECONDS);
  }



  const onOpenEmail = () => {
    Linking.openURL('mailto:').catch(() => {});
  };


  return(

    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}>
        <Header />

        <View style={{ alignItems: 'center' }}>
          {/* Envelope icon with green check badge */}
          <View style={{ marginBottom: 20 }}>
            <View
              style={{
                width: 100, height: 100, borderRadius: 28,
                backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center',
              }}>
              <Ionicons name="mail-outline" size={46} color={colors.primary} />
            </View>
            <View
              style={{
                position: 'absolute', right: -6, bottom: -6, width: 30, height: 30, borderRadius: 15,
                backgroundColor: colors.successSoft, borderWidth: 3, borderColor: colors.bg,
                alignItems: 'center', justifyContent: 'center',
              }}>
              <Ionicons name="checkmark" size={16} color={colors.success} />
            </View>
          </View>

          <Text style={typography.h1}>Check your inbox</Text>
          <Text style={[typography.body, { marginTop: 12 }]}>We sent a verification link to</Text>

          <View
            style={{
              backgroundColor: '#fff', borderRadius: 12, paddingVertical: 12, paddingHorizontal: 24,
              marginVertical: 14, alignSelf: 'stretch', alignItems: 'center',
            }}>
            <Text style={{ color: colors.primary, fontWeight: '700' }} numberOfLines={1}>
              {email ?? 'your email'}
            </Text>
          </View>

          <Text style={[typography.body, { textAlign: 'center', lineHeight: 21 }]}>
            Tap the link in your email to activate your{'\n'}account and start earning your screen time.
          </Text>
        </View>

        <View style={{ marginTop: 32, gap: 12 }}>
          <Button label="Open Email App" onPress={onOpenEmail} />
          <Button label="Back to Login" variant="outline" onPress={() => router.replace('/(auth)/login')} />
        </View>

        {/* Resend card */}
        <View
          style={{
            backgroundColor: '#fff', borderRadius: radius.lg, padding: 20,
            alignItems: 'center', marginTop: 20,
          }}>
          <Text style={typography.title}>Didn’t receive an email?</Text>
          <Text style={[typography.small, { textAlign: 'center', marginVertical: 8, lineHeight: 18 }]}>
            Check your spam folder, or we can{'\n'}send you a fresh link.
          </Text>
          <Pressable
            onPress={onResend}
            disabled={cooldown > 0}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 8, opacity: cooldown > 0 ? 0.6 : 1 }}>
            <Ionicons name="paper-plane-outline" size={18} color={colors.primary} />
            <Text style={{ color: colors.primary, fontWeight: '700' }}>
              {cooldown > 0 ? `Resend in ${cooldown}s` : sent ? 'Resend again' : 'Resend Email'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>

  )



}