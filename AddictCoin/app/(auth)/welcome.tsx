import React from 'react';
import { Text, View, StyleSheet, StatusBar, Image, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/common/Button';
import { radius, spacing, typography } from '@/theme';
import { Header } from '@/components/common/Header';

function WelcomeIllustration() {
  return (
    <View style={styles.illustration}>
      <View style={styles.groundShadow} />

      <View style={styles.phone}>
        <View style={styles.phoneNotch} />
        <View style={styles.checkCircle}>
          <Ionicons name="checkmark" size={55} color="#6250B8" />
        </View>
        <View style={styles.phoneLine} />
        <View style={styles.phoneLineSmall} />
        <View style={styles.phoneBottomLine} />
      </View>

      {/* Plant */}
      <View style={styles.plant}>
        <View style={styles.stem} />
        <Ionicons name="leaf" size={32} color="#B8DCA9" style={styles.leafOne} />
        <Ionicons name="leaf" size={30} color="#B8DCA9" style={styles.leafTwo} />
        <Ionicons name="leaf" size={28} color="#B8DCA9" style={styles.leafThree} />
        <View style={styles.pot}>
          <View style={styles.potLine} />
        </View>
      </View>

      {/* Book */}
      <View style={styles.book}>
        <View style={styles.bookPage} />
      </View>

      {/* Coins */}
      <View style={styles.coins}>
        <View style={styles.coin} />
        <View style={styles.coin} />
        <View style={styles.coin} />
      </View>
    </View>
  );
}

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}>
        {/* Logo (outside the card, like Header on login) */}
        {/* <View style={styles.logoContainer}>
          <Image
            source={require('../../assets/images/appicon.png')}
            style={{ width: 64, height: 64, resizeMode: 'contain' }}
          />
        </View> */}
        <Header/>

        {/* Frosted card: same as login */}
        <View style={styles.card}>
          <View style={styles.illustrationContainer}>
            <WelcomeIllustration />
          </View>

          <View style={styles.content}>
            <Text style={styles.title}>Earn Your{'\n'}Screen Time.</Text>
            <Text style={styles.description}>
              Build better habits. Earn coins.{'\n'}
              Spend them on time that matters.
            </Text>
          </View>

          <Button label="Get Started" onPress={() => router.push('/(auth)/signup')} />
          <Button
            label="Login"
            variant="outline"
            onPress={() => router.push('/(auth)/login')}
            style={{ marginTop: 12 }}
          />
        </View>

        {/* Footer outside the card, like the banner on login */}
        <View style={styles.footer}>
          <View style={styles.footerTop}>
            <Ionicons name="shield-checkmark-outline" size={19} color="#6250B8" />
            <Text style={styles.footerHighlight}>Better balance starts with one small habit.</Text>
          </View>
          <Text style={[typography.small, styles.footerText]}>Your time. Your choices. Your rewards.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },

  // Same look as the card on login / signup / forgot-password
  card: {
    backgroundColor: 'rgba(255,255,255,0.93)',
    borderRadius: radius.lg + 6,
    padding: 22,
    shadowColor: '#2A1B6B',
    shadowOpacity: 0.18,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },

  illustrationContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },

  illustration: {
    width: 270,
    height: 230,
    position: 'relative',
  },

  groundShadow: {
    position: 'absolute',
    bottom: 13,
    left: 16,
    width: 238,
    height: 28,
    borderRadius: 100,
    backgroundColor: '#EEE8FC',
  },

  phone: {
    position: 'absolute',
    left: 43,
    top: 8,
    width: 108,
    height: 190,
    borderRadius: 24,
    backgroundColor: '#D9CEFF',
    borderWidth: 2,
    borderColor: '#6552B9',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-8deg' }],
  },

  phoneNotch: {
    position: 'absolute',
    top: 5,
    width: 43,
    height: 10,
    borderRadius: 8,
    backgroundColor: '#A995F5',
    borderWidth: 1,
    borderColor: '#6552B9',
  },

  checkCircle: {
    width: 64,
    height: 64,
    borderRadius: 40,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#6552B9',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  phoneLine: {
    width: 40,
    height: 5,
    borderRadius: 5,
    backgroundColor: '#A995F5',
    marginTop: 14,
  },

  phoneLineSmall: {
    width: 24,
    height: 4,
    borderRadius: 5,
    backgroundColor: '#A995F5',
    marginTop: 7,
  },

  phoneBottomLine: {
    width: 27,
    height: 3,
    borderRadius: 5,
    backgroundColor: '#6552B9',
    marginTop: 17,
  },

  plant: {
    position: 'absolute',
    right: 28,
    top: 76,
    width: 65,
    height: 110,
  },

  stem: {
    position: 'absolute',
    width: 2,
    height: 72,
    backgroundColor: '#6552B9',
    left: 32,
    top: 10,
  },

  leafOne: {
    position: 'absolute',
    left: 0,
    top: 15,
    transform: [{ rotate: '-35deg' }],
  },

  leafTwo: {
    position: 'absolute',
    right: 3,
    top: 0,
    transform: [{ rotate: '35deg' }],
  },

  leafThree: {
    position: 'absolute',
    right: 0,
    top: 35,
    transform: [{ rotate: '15deg' }],
  },

  pot: {
    position: 'absolute',
    bottom: 0,
    left: 10,
    width: 45,
    height: 35,
    borderWidth: 1.5,
    borderColor: '#6552B9',
    backgroundColor: '#F0EAFF',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },

  potLine: {
    height: 3,
    backgroundColor: '#6552B9',
  },

  book: {
    position: 'absolute',
    bottom: 29,
    right: 28,
    width: 88,
    height: 17,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#6552B9',
  },

  bookPage: {
    margin: 4,
    height: 5,
    backgroundColor: '#C8B9FF',
  },

  coins: {
    position: 'absolute',
    bottom: 16,
    left: 122,
    alignItems: 'center',
  },

  coin: {
    width: 42,
    height: 13,
    marginTop: -3,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#6552B9',
    backgroundColor: '#A995F5',
  },

  content: {
    alignItems: 'center',
    marginBottom: 24,
  },

  title: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '800',
    color: '#252536',
    textAlign: 'center',
  },

  description: {
    fontSize: 14,
    lineHeight: 21,
    color: '#4A4666',
    textAlign: 'center',
    marginTop: 12,
  },

  footer: {
    alignItems: 'center',
    marginTop: 20,
  },

  footerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  footerHighlight: {
    fontSize: 12,
    color: '#604AB5',
  },

  footerText: {
    color: '#4A4666',
    marginTop: 10,
  },
});