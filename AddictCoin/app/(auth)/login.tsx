import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/common/Button';
import { Header } from '@/components/common/Header';
import { Input } from '@/components/common/Input';
import { InfoBanner } from '@/components/common/InfoBanner';
import { useAuthStore } from '@/store/authStore';
import { colors, spacing, typography } from '@/theme';


export default function LoginScreen() {

 
  const login = useAuthStore((s) => s.login);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

    const onSubmit = async () => {
    setLoading(true);
    const ok = await login(email.trim(), password);
    setLoading(false);
    if (ok) router.replace('/(tabs)');
    else setError('Incorrect password. Please try again.');
  };

  return ( 

      <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }} keyboardShouldPersistTaps="handled">
        <Header />
        <Text style={typography.h1}>Welcome back</Text>
        <Text style={[typography.body, { marginTop: 6, marginBottom: 28 }]}>
          Good to see you again.{'\n'}Your next good habit is waiting.
        </Text>

        <Input
          label="Email address"
          icon="mail-outline"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          valid={email.includes('@')}
          placeholder="you@email.com"
        />
        <Input
          label="Password"
          icon="lock-closed-outline"
          secure
          value={password}
          onChangeText={(t) => { setPassword(t); setError(''); }}
          error={error}
          placeholder="Enter your password"
        />

        <Pressable onPress={() => router.push('/(auth)/forgot-password')} style={{ alignSelf: 'flex-end', marginBottom: 24 }}>
          <Text style={{ color: colors.primary, fontWeight: '700' }}>Forgot Password?</Text>
        </Pressable>

        <Button label="Login" onPress={onSubmit} loading={loading} />

        <View style={{ flexDirection: 'row', justifyContent: 'center', marginVertical: 20 }}>
          <Text style={typography.body}>New to AddictCoin? </Text>
          <Pressable onPress={() => router.push('/(auth)/signup')}>
            <Text style={{ color: colors.primary, fontWeight: '700' }}>Sign Up</Text>
          </Pressable>
        </View>

        <InfoBanner title="A little less scrolling." sub="A little more living." />
        <Text style={[typography.small, { textAlign: 'center', marginTop: 16 }]}>Demo password: Password@123</Text>
      </ScrollView>
    </SafeAreaView>

  )


}