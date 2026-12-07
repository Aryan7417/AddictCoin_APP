
import React from 'react';
import {
  Text,
  View,
  StyleSheet,
  StatusBar,
  Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/common/Button';
import { colors, spacing, typography } from '@/theme';

function WelcomeIllustration() {
  return (
    <View style={styles.illustration}>

      
      <View style={styles.groundShadow} />

      <View style={styles.phone}>
        <View style={styles.phoneNotch} />

        <View style={styles.checkCircle}>
          <Ionicons
            name="checkmark"
            size={55}
            color="#6250B8"
          />
        </View>

        <View style={styles.phoneLine} />
        <View style={styles.phoneLineSmall} />
        <View style={styles.phoneBottomLine} />
      </View>

      {/* Plant */}
      <View style={styles.plant}>
        <View style={styles.stem} />

        <Ionicons
          name="leaf"
          size={32}
          color="#B8DCA9"
          style={styles.leafOne}
        />

        <Ionicons
          name="leaf"
          size={30}
          color="#B8DCA9"
          style={styles.leafTwo}
        />

        <Ionicons
          name="leaf"
          size={28}
          color="#B8DCA9"
          style={styles.leafThree}
        />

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
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F7F7FC"
      />

      {/* Logo */}

<View style={styles.logoContainer}>
  <Image
    source={require('../../assets/images/appicon.png')}
    style={{
      width: 64,
      height: 64,
      resizeMode: 'contain',
    }}
  />
</View>
      {/* Illustration */}
      <View style={styles.illustrationContainer}>
        <WelcomeIllustration />
      </View>

      {/* Title */}
      <View style={styles.content}>
        <Text style={styles.title}>
          Earn Your{'\n'}Screen Time.
        </Text>

        <Text style={styles.description}>
          Build better habits. Earn coins.{'\n'}
          Spend them on time that matters.
        </Text>
      </View>

      {/* Buttons */}
      <View style={styles.actions}>
        <Button
          label="Get Started"
          onPress={() => router.push('/(auth)/signup')}
          style={styles.primaryButton}
        />

        <Button
          label="Login"
          variant="outline"
          onPress={() => router.push('/(auth)/login')}
          style={styles.secondaryButton}
        />
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.footerTop}>
          <Ionicons
            name="shield-checkmark-outline"
            size={19}
            color="#6250B8"
          />

          <Text style={styles.footerHighlight}>
            Better balance starts with one small habit.
          </Text>
        </View>

        <Text style={styles.footerText}>
          Your time. Your choices. Your rewards.
        </Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7FC',
    paddingHorizontal: 24,
  },

  logoContainer: {
    alignItems: 'center',
    marginTop: 20,
  },

  logo: {
    width: 64,
    height: 64,
    borderRadius: 18,
    backgroundColor: '#7138F5',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },

  logoText: {
    color: '#FFFFFF',
    fontSize: 34,
    fontWeight: '900',
  },

  logoIcon: {
    position: 'absolute',
    right: 5,
    top: 5,
  },

  illustrationContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 250,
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
    marginBottom: 20,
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
    color: '#858397',
    textAlign: 'center',
    marginTop: 12,
  },

  actions: {
    width: '100%',
    marginBottom: 8,
  },

  primaryButton: {
    height: 56,
    borderRadius: 16,
    backgroundColor: '#604AB5',
  },

  secondaryButton: {
    height: 56,
    borderRadius: 16,
    marginTop: 12,
    backgroundColor: '#FFFFFF',
  },

  footer: {
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 20,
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
    fontSize: 12,
    color: '#858397',
    marginTop: 10,
  },
});
