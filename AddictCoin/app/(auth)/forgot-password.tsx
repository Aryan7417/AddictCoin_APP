// import React, { useState } from 'react';
// import { ScrollView, Text, View } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Button } from '@/components/common/Button';
// import { Header } from '@/components/common/Header';
// import { InfoBanner } from '@/components/common/InfoBanner';
// import { Input } from '@/components/common/Input';
// import { isValidEmail } from '@/features/auth/validators';
// import { colors, radius, spacing, typography } from '@/theme';

// export default function ForgotPasswordScreen(){

//       const [email, setEmail] = useState('');
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [sent, setSent] = useState(false);


//     const onSend = async () => {
//     if (!isValidEmail(email)) {
//       setError('Enter a valid email address.');
//       return;
//     }
//     setLoading(true);
//     // TODO: call POST /auth/forgot-password with { email }
//     // Always show the same success message, so nobody can learn which emails are registered.
//     await new Promise((r) => setTimeout(r, 600));
//     setLoading(false);
//     setSent(true);
//   };


//    return (
//     <SafeAreaView style={{ flex: 1 }}>
//       <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
//         <Header />

//         <View
//           style={{
//             width: 72, height: 72, borderRadius: 20, backgroundColor: colors.primarySoft,
//             alignItems: 'center', justifyContent: 'center', marginBottom: 20,
//           }}>
//           <Ionicons name="lock-closed-outline" size={30} color={colors.primary} />
//         </View>

//         <Text style={typography.h1}>Forgot your password?</Text>
//         <Text style={[typography.body, { marginTop: 10, marginBottom: 40, lineHeight: 21 }]}>
//           No worries. Enter your email and we’ll{'\n'}send you a link to reset your password.
//         </Text>

//         <Input
//           label="Email address"
//           icon="mail-outline"
//           value={email}
//           onChangeText={(t) => { setEmail(t); setError(''); setSent(false); }}
//           keyboardType="email-address"
//           valid={isValidEmail(email)}
//           error={error}
//           placeholder="you@email.com"
//         />
//         {!error && (
//           <Text style={[typography.small, { marginTop: -8, marginBottom: 20 }]}>Use the email you signed up with.</Text>
//         )}

//         {sent && (
//           <View
//             style={{
//               flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.successSoft,
//               borderRadius: radius.md, padding: 14, marginBottom: 16,
//             }}>
//             <Ionicons name="checkmark-circle" size={20} color={colors.success} />
//             <Text style={{ flex: 1, color: colors.success, fontSize: 13 }}>
//               If this email is linked to an account, a reset link is on its way.
//             </Text>
//           </View>
//         )}

//         <View style={{ gap: 12, marginBottom: 24 }}>
//           <Button label={sent ? 'Send Again' : 'Send Reset Link'} onPress={onSend} loading={loading} />
//           <Button label="Back to Login" variant="outline" onPress={() => router.replace('/(auth)/login')} />
//         </View>

//         <InfoBanner
//           icon="lock-closed-outline"
//           title="A secure way back in"
//           sub="We’ll only send a link if this email is linked to an AddictCoin account."
//         />
//       </ScrollView>
//     </SafeAreaView>
//   )

// }


import React, { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/common/Button';
import { Header } from '@/components/common/Header';
import { InfoBanner } from '@/components/common/InfoBanner';
import { Input } from '@/components/common/Input';
import { isValidEmail } from '@/features/auth/validators';
import { colors, radius, spacing, typography } from '@/theme';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const onSend = async () => {
    if (!isValidEmail(email)) {
      setError('Enter a valid email address.');
      return;
    }
    setLoading(true);
    // TODO: call POST /auth/forgot-password with { email }
    // Always show the same success message, so nobody can learn which emails are registered.
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    setSent(true);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        <Header />

        {/* Frosted card: image around it stays visible, text inside is always readable */}
        <View
          style={{
            backgroundColor: 'rgba(255,255,255,0.63)',
            //  backgroundColor: 'rgba(182, 157, 228, 0.63)',
            borderRadius: radius.lg + 6,
            padding: 22,
            shadowColor: '#2A1B6B',
            shadowOpacity: 0.18,
            shadowRadius: 20,
            shadowOffset: { width: 0, height: 8 },
            elevation: 8,
          }}>
          <View
            style={{
              width: 72, height: 72, borderRadius: 20, backgroundColor: colors.primarySoft,
              alignItems: 'center', justifyContent: 'center', marginBottom: 20,
            }}>
            <Ionicons name="lock-closed-outline" size={30} color={colors.primary} />
          </View>

          <Text style={typography.h1}>Forgot your password?</Text>
          <Text style={[typography.body, { marginTop: 10, marginBottom: 32, lineHeight: 21, color: '#4A4666' }]}>
            No worries. Enter your email and we’ll{'\n'}send you a link to reset your password.
          </Text>

          <Input
            label="Email address"
            icon="mail-outline"
            value={email}
            onChangeText={(t) => { setEmail(t); setError(''); setSent(false); }}
            keyboardType="email-address"
            valid={isValidEmail(email)}
            error={error}
            placeholder="you@email.com"
          />
          {!error && (
            <Text style={[typography.small, { marginTop: -8, marginBottom: 20, color: '#4A4666' }]}>
              Use the email you signed up with.
            </Text>
          )}

          {sent && (
            <View
              style={{
                flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.successSoft,
                borderRadius: radius.md, padding: 14, marginBottom: 16,
              }}>
              <Ionicons name="checkmark-circle" size={20} color={colors.success} />
              <Text style={{ flex: 1, color: colors.success, fontSize: 13 }}>
                If this email is linked to an account, a reset link is on its way.
              </Text>
            </View>
          )}

          <View style={{ gap: 12, marginBottom: 20 }}>
            <Button label={sent ? 'Send Again' : 'Send Reset Link'} onPress={onSend} loading={loading} />
            <Button label="Back to Login" variant="outline" onPress={() => router.replace('/(auth)/login')} />
          </View>

          <InfoBanner
            icon="lock-closed-outline"
            title="A secure way back in"
            sub="We’ll only send a link if this email is linked to an AddictCoin account."
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}