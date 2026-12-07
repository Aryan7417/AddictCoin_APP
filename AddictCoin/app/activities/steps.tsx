import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pedometer } from 'expo-sensors';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Header } from '@/components/common/Header';
import { IconBox } from '@/components/common/IconBox';
import { ProgressBar } from '@/components/common/ProgressBar';
import { LOCATION, STEPS } from '@/constants/rewards';
import { useStepsStore } from '@/features/activities/steps/stepsStores';
import { useWalletStore } from '@/store/walletStore';
import { radius, spacing, useTheme } from '@/theme';


type Tab = 'steps' | 'location';



export default function StepsScreen() {

      const { colors, type, isDark } = useTheme();
  const { target, steps, stepsClaimed, locDone, locDistance, ensureToday, addSteps, markStepsClaimed } = useStepsStore();
  const addEarning = useWalletStore((s) => s.addEarning);

  const [tab, setTab] = useState<Tab>('steps');
  const [sensor, setSensor] = useState<'checking' | 'ok' | 'denied' | 'unavailable'>('checking');
  const last = useRef(0);

  const reward = Math.round(target / STEPS.stepsPerCoin);
  const done = steps >= target;
  const onPrimary = isDark ? '#14111F' : '#fff';



  useEffect(() => { ensureToday(); }, []);



   useEffect(() => {
    let sub: { remove: () => void } | null = null;
    (async () => {
      const available = await Pedometer.isAvailableAsync();
      if (!available) return setSensor('unavailable');
      const perm = await Pedometer.requestPermissionsAsync();
      if (!perm.granted) return setSensor('denied');
      setSensor('ok');
      sub = Pedometer.watchStepCount((r) => {
        const delta = r.steps - last.current;
        last.current = r.steps;
        if (delta > 0) addSteps(delta);
      });
    })();
    return () => sub?.remove();
  }, []);




    const onClaim = () => {
    if (!done || stepsClaimed) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    addEarning('Daily step goal', `${target.toLocaleString()} steps · ${time}`, reward, 'footsteps-outline');
    markStepsClaimed();
  };





  return(


     <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}>
        <Header />
        <Text style={type.h1}>Step Counter</Text>
        <Text style={[type.body, { marginTop: 4, marginBottom: 20 }]}>Walk more. Earn more.</Text>

        {/* Option A / Option B */}
        <View style={{ flexDirection: 'row', backgroundColor: colors.card, borderRadius: radius.pill, padding: 4, marginBottom: 20 }}>
          {([['steps', 'Steps challenge'], ['location', 'Location challenge']] as const).map(([k, label]) => {
            const on = tab === k;
            return (
              <Pressable
                key={k}
                onPress={() => setTab(k)}
                style={{ flex: 1, paddingVertical: 11, borderRadius: radius.pill, alignItems: 'center', backgroundColor: on ? colors.primary : 'transparent' }}>
                <Text style={{ fontWeight: '700', color: on ? onPrimary : colors.primary }}>{label}</Text>
              </Pressable>
            );
          })}
        </View>

        {tab === 'steps' ? (
          <>
            <Card>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <IconBox icon="footsteps-outline" />
                <View style={{ marginLeft: 12, flex: 1 }}>
                  <Text style={type.title}>Today’s random target</Text>
                  <Text style={type.small}>A new target every day.</Text>
                </View>
                <Text style={{ color: colors.primary, fontWeight: '800' }}>+{reward} coins</Text>
              </View>

              <Text style={{ fontSize: 44, fontWeight: '800', color: colors.text, marginTop: 20 }}>
                {Math.min(steps, 99999).toLocaleString()}
                <Text style={{ fontSize: 16, fontWeight: '500', color: colors.muted }}> / {target.toLocaleString()} steps</Text>
              </Text>
              <ProgressBar value={steps} max={target} />
              <Text style={[type.small, { marginTop: 8 }]}>
                {done ? 'Target complete!' : `${(target - steps).toLocaleString()} steps to go`}
              </Text>
            </Card>

            <Button
              label={stepsClaimed ? 'Claimed ✓' : done ? `Claim ${reward} coins` : 'Keep walking...'}
              onPress={onClaim}
              disabled={!done || stepsClaimed}
            />

            {sensor !== 'ok' && sensor !== 'checking' && (
              <Text style={[type.small, { color: colors.danger, marginTop: 12 }]}>
                {sensor === 'denied'
                  ? 'Activity permission denied. Allow “Physical activity” in phone Settings to count steps.'
                  : 'Step sensor not available on this device (emulator?).'}
              </Text>
            )}

            {/* Emulator par sensor nahi hota, isliye test ke liye */}
            {__DEV__ && <Button small variant="soft" label="+500 steps (test only)" onPress={() => addSteps(500)} style={{ marginTop: 16, alignSelf: 'flex-start' }} />}

            <Text style={[type.small, { marginTop: 16 }]}>
              Steps abhi sirf tab ginay jaate hain jab app khula ho. Background counting native module ke saath baad mein aayegi.
            </Text>
          </>
        ) : (
          <>
            <Card>
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <IconBox icon="navigate-outline" />
                <View style={{ marginLeft: 12, flex: 1 }}>
                  <Text style={type.title}>Random location</Text>
                  <Text style={type.small}>Walk to a spot on the map.</Text>
                </View>
              </View>
              <Text style={[type.body, { marginTop: 14, lineHeight: 21 }]}>
                Map par ek random destination aayega ({locDistance} m door). Wahan tak chal ke pahuncho aur coins kamao.
              </Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 }}>
                <Text style={{ color: colors.primary, fontWeight: '700' }}>
                  ~{Math.round(locDistance / LOCATION.metersPerCoin) + LOCATION.bonus} coins
                </Text>
                <Text style={type.small}>{locDone} / {LOCATION.dailyLimit} done today</Text>
              </View>
            </Card>

            <Button
              label={locDone >= LOCATION.dailyLimit ? 'Daily limit reached' : 'Open map challenge'}
              disabled={locDone >= LOCATION.dailyLimit}
              onPress={() => router.push('/activities/location-challenge' as any)}
            />
          </>
        )}
      </ScrollView>
    </SafeAreaView>

  )
}
