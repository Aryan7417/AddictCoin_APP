
import React, { useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/common/Button';
import { Header } from '@/components/common/Header';
import { Input } from '@/components/common/Input';
import { isStrongPassword, isValidEmail } from '@/features/auth/validators';
import { colors, radius, spacing, typography } from '@/theme';

type Errors = { name?: string; email?: string; password?: string; confirm?: string; terms?: string };

export default function SignUpScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);

  const strong = isStrongPassword(password);

  const onSubmit = async () => {
    const e: Errors = {};
    if (!name.trim()) e.name = 'Please enter your full name.';
    if (!isValidEmail(email)) e.email = 'Enter a valid email address.';
    if (!strong) e.password = 'Use 8+ characters with a number and a symbol.';
    if (confirm !== password) e.confirm = 'Passwords do not match.';
    if (!agree) e.terms = 'Please accept the Terms & Privacy Policy.';
    setErrors(e);
    if (Object.keys(e).length) return;

    setLoading(true);
    // TODO: call POST /auth/signup here
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    router.push({ pathname: '/(auth)/verify-email', params: { email: email.trim() } });
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        <Header />

        {/* Frosted card: image around it stays visible, text inside is always readable */}
        <View
          style={{
            backgroundColor: 'rgba(255,255,255,0.93)',
            borderRadius: radius.lg + 6,
            padding: 22,
            shadowColor: '#2A1B6B',
            shadowOpacity: 0.18,
            shadowRadius: 20,
            shadowOffset: { width: 0, height: 8 },
            elevation: 8,
          }}>
          <Text style={typography.h1}>Create your account</Text>
          <Text style={[typography.body, { marginTop: 6, marginBottom: 24, color: '#4A4666' }]}>
            A more balanced day starts here.
          </Text>

          <Input
            label="Full name"
            icon="person-outline"
            value={name}
            onChangeText={(t) => { setName(t); setErrors((p) => ({ ...p, name: undefined })); }}
            autoCapitalize="words"
            error={errors.name}
            placeholder="Your name"
          />

          <Input
            label="Email address"
            icon="mail-outline"
            value={email}
            onChangeText={(t) => { setEmail(t); setErrors((p) => ({ ...p, email: undefined })); }}
            keyboardType="email-address"
            valid={isValidEmail(email)}
            error={errors.email}
            placeholder="you@email.com"
          />

          <Input
            label="Password"
            icon="lock-closed-outline"
            secure
            value={password}
            onChangeText={(t) => { setPassword(t); setErrors((p) => ({ ...p, password: undefined })); }}
            error={errors.password}
            placeholder="Create a password"
          />
          {!errors.password && (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: -8, marginBottom: spacing.md }}>
              <Ionicons name={strong ? 'checkmark' : 'ellipse-outline'} size={14} color={strong ? colors.success : '#4A4666'} />
              <Text style={{ fontSize: 12, color: strong ? colors.success : '#4A4666' }}>
                8+ characters, a number & a symbol
              </Text>
            </View>
          )}

          <Input
            label="Confirm password"
            icon="lock-closed-outline"
            secure
            value={confirm}
            onChangeText={(t) => { setConfirm(t); setErrors((p) => ({ ...p, confirm: undefined })); }}
            error={errors.confirm}
            placeholder="Re-enter password"
          />

          {/* Terms checkbox */}
          <Pressable
            onPress={() => { setAgree(!agree); setErrors((p) => ({ ...p, terms: undefined })); }}
            style={{ flexDirection: 'row', alignItems: 'center', marginVertical: spacing.sm }}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: agree }}>
            <View
              style={{
                width: 24, height: 24, borderRadius: 6, marginRight: 12,
                backgroundColor: agree ? colors.primary : '#fff',
                borderWidth: 1.5, borderColor: colors.primary,
                alignItems: 'center', justifyContent: 'center',
              }}>
              {agree && <Ionicons name="checkmark" size={16} color="#fff" />}
            </View>
            <Text style={{ color: colors.primary, flex: 1, lineHeight: 20 }}>
              I agree to the Terms & Conditions{'\n'}and Privacy Policy.
            </Text>
          </Pressable>
          {errors.terms ? (
            <Text style={{ color: colors.danger, fontSize: 12, marginBottom: 8 }}>{errors.terms}</Text>
          ) : null}

          <Button label="Create Account" onPress={onSubmit} loading={loading} style={{ marginTop: spacing.md }} />

          <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 18 }}>
            <Text style={[typography.body, { color: '#4A4666' }]}>Already have an account? </Text>
            <Pressable onPress={() => router.replace('/(auth)/login')}>
              <Text style={{ color: colors.primary, fontWeight: '700' }}>Login</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}