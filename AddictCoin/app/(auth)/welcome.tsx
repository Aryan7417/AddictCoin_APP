import React from 'react';
import { Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/common/Button';
import { colors, spacing, typography } from '@/theme';


export default function WelcomeScreen() {
    return(

     
        <SafeAreaView style={{ flex: 1, padding: spacing.lg }}>
      <View style={{ alignItems: 'center', marginTop: 16 }}>
        <View style={{ width: 64, height: 64, borderRadius: 18, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#fff', fontWeight: '800', fontSize: 30 }}>A</Text>
        </View>
      </View>

      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <View style={{ width: 150, height: 230, borderRadius: 28, backgroundColor: colors.primarySoft, borderWidth: 3, borderColor: colors.primary, alignItems: 'center', justifyContent: 'center' }}>
          <Ionicons name="checkmark-circle" size={80} color={colors.primary} />
        </View>
      </View>

      <Text style={[typography.h1, { textAlign: 'center', fontSize: 34, lineHeight: 40 }]}>Earn Your{'\n'}Screen Time.</Text>
      <Text style={[typography.body, { textAlign: 'center', marginVertical: 14 }]}>
        Build better habits. Earn coins.{'\n'}Spend them on time that matters.
      </Text>

      <Button label="Get Started" onPress={() => router.push('/(auth)/signup')} style={{ marginTop: 8 }} />
      <Button label="Login" variant="outline" onPress={() => router.push('/(auth)/login')} style={{ marginTop: 12 }} />

      <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 18, gap: 6 }}>
        <Ionicons name="shield-checkmark-outline" size={16} color={colors.primary} />
        <Text style={{ color: colors.primary, fontSize: 13 }}>Better balance starts with one small habit.</Text>
      </View>
      <Text style={[typography.small, { textAlign: 'center', marginTop: 6 }]}>Your time. Your choices. Your rewards.</Text>
    </SafeAreaView>
    )


}