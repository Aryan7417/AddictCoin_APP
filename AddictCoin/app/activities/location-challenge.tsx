import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import MapView, { Circle, Marker, Polyline } from 'react-native-maps';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/common/Button';
import { Header } from '@/components/common/Header';
import { LOCATION } from '@/constants/rewards';
import { LatLng, distanceM, randomDestination } from '@/features/activities/steps/geo';
import { useStepsStore } from '@/features/activities/steps/stepsStores';
import { useWalletStore } from '@/store/walletStore';
import { radius, spacing, useTheme } from '@/theme';


type Status = 'idle' | 'loading' | 'active' | 'arrived' | 'claimed';



export default function LocationChallengeScreen() {


    const { colors, type, isDark } = useTheme();
  const { locDistance, setLocDistance, locDone, markLocationDone, ensureToday } = useStepsStore();
  const addEarning = useWalletStore((s) => s.addEarning);

  const [status, setStatus] = useState<Status>('idle');
  const [origin, setOrigin] = useState<LatLng | null>(null);
  const [dest, setDest] = useState<LatLng | null>(null);
  const [me, setMe] = useState<LatLng | null>(null);
  const [path, setPath] = useState<LatLng[]>([]);
  const [walked, setWalked] = useState(0);
  const [note, setNote] = useState('');

  const mapRef = useRef<MapView>(null);
  const watch = useRef<Location.LocationSubscription | null>(null);
  const pathRef = useRef<LatLng[]>([]);
  const walkedRef = useRef(0);
  const destRef = useRef<LatLng | null>(null);
  const startDist = useRef(0);

  const onPrimary = isDark ? '#14111F' : '#fff';
  const remaining = me && dest ? Math.round(distanceM(me, dest)) : null;
  const coins = Math.round(startDist.current / LOCATION.metersPerCoin) + LOCATION.bonus;
  const limitReached = locDone >= LOCATION.dailyLimit;





  useEffect(() => { ensureToday(); return () => watch.current?.remove(); }, []);


  const stopWatch = () => { watch.current?.remove(); watch.current = null; };


  const reset = () => {
    stopWatch();
    setStatus('idle'); setDest(null); setPath([]); setWalked(0); setNote('');
    pathRef.current = []; walkedRef.current = 0;
  };


  const start = async () => {
    setNote('');
    setStatus('loading');
    const perm = await Location.requestForegroundPermissionsAsync();
    if (!perm.granted) { setStatus('idle'); return setNote('Location permission chahiye. Phone Settings mein allow karo.'); }

    const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
    const o = { latitude: pos.coords.latitude, longitude: pos.coords.longitude };
    const d = randomDestination(o, locDistance);

    setOrigin(o); setMe(o); setDest(d); destRef.current = d;
    startDist.current = distanceM(o, d);
    pathRef.current = [o]; walkedRef.current = 0;
    setPath([o]); setWalked(0);
    setStatus('active');
    setTimeout(() => mapRef.current?.fitToCoordinates([o, d], { edgePadding: { top: 60, bottom: 60, left: 60, right: 60 }, animated: true }), 400);

    watch.current = await Location.watchPositionAsync(
      { accuracy: Location.Accuracy.High, distanceInterval: 5, timeInterval: 2000 },
      (loc) => {
        // Fake GPS app pakdo (Android)
        if (loc.mocked) { setNote('Fake location detect hui. Real GPS use karo.'); return; }
        // Bahut kharab signal ko ignore karo
        if ((loc.coords.accuracy ?? 999) > 50) return;

        const p = { latitude: loc.coords.latitude, longitude: loc.coords.longitude };
        const prev = pathRef.current[pathRef.current.length - 1];
        if (prev) walkedRef.current += distanceM(prev, p);
        pathRef.current = [...pathRef.current, p];
        setMe(p); setPath(pathRef.current); setWalked(Math.round(walkedRef.current));
        setNote('');

        const dd = destRef.current;
        if (dd && distanceM(p, dd) <= LOCATION.arriveRadius) {
          // Teleport rokne ke liye: kam se kam aadhi doori chalna zaroori
          if (walkedRef.current >= startDist.current * 0.5) {
            stopWatch();
            setStatus('arrived');
          } else {
            setNote('Destination tak chal ke pahuncho, itni jaldi nahi.');
          }
        }
      }
    );
  };



  const claim = () => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    addEarning('Location challenge', `${Math.round(startDist.current)} m walk · ${time}`, coins, 'navigate-outline');
    markLocationDone();
    setStatus('claimed');
  };



  return(



    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 40 }}>
        <Header />
        <Text style={type.h1}>Location challenge</Text>
        <Text style={[type.body, { marginTop: 4, marginBottom: 16 }]}>Walk to the spot to earn coins.</Text>

        {/* Map */}
        <View style={{ height: 300, borderRadius: radius.lg, overflow: 'hidden', backgroundColor: colors.primarySoft, marginBottom: 16 }}>
          {origin ? (
            <MapView
              ref={mapRef}
              style={{ flex: 1 }}
              userInterfaceStyle={isDark ? 'dark' : 'light'}
              initialRegion={{ ...origin, latitudeDelta: 0.01, longitudeDelta: 0.01 }}
              showsUserLocation
              showsMyLocationButton={false}>
              {dest && (
                <>
                  <Marker coordinate={dest} title="Destination" pinColor="#F5B83D" />
                  <Circle center={dest} radius={LOCATION.arriveRadius} strokeColor={colors.primary} fillColor="rgba(94,74,176,0.18)" />
                  {/* Seedhi line = disha. Asli walking route ke liye Directions API judegi */}
                  {me && <Polyline coordinates={[me, dest]} strokeColor={colors.primary} strokeWidth={3} lineDashPattern={[8, 8]} />}
                </>
              )}
              {path.length > 1 && <Polyline coordinates={path} strokeColor="#2E8B57" strokeWidth={4} />}
            </MapView>
          ) : (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
              <Ionicons name="map-outline" size={48} color={colors.primary} />
              <Text style={[type.body, { marginTop: 8 }]}>Map yahan dikhega</Text>
            </View>
          )}
        </View>

        {/* Idle: distance chunna */}
        {status === 'idle' && (
          <>
            <Text style={[type.title, { marginBottom: 10 }]}>Distance</Text>
            <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
              {LOCATION.distances.map((m) => {
                const on = locDistance === m;
                return (
                  <Pressable
                    key={m}
                    onPress={() => setLocDistance(m)}
                    style={{ flex: 1, paddingVertical: 12, borderRadius: radius.md, alignItems: 'center', backgroundColor: on ? colors.primary : colors.card }}>
                    <Text style={{ fontWeight: '700', color: on ? onPrimary : colors.primary }}>{m >= 1000 ? `${m / 1000} km` : `${m} m`}</Text>
                  </Pressable>
                );
              })}
            </View>
            <Text style={[type.small, { marginBottom: 16 }]}>
              {locDone} / {LOCATION.dailyLimit} challenges done today · ~{Math.round(locDistance / LOCATION.metersPerCoin) + LOCATION.bonus} coins
            </Text>
            <Button label={limitReached ? 'Daily limit reached' : 'Get random destination'} onPress={start} disabled={limitReached} />
          </>
        )}

        {status === 'loading' && <Button label="Finding a spot..." loading onPress={() => {}} />}

        {/* Active: progress */}
        {status === 'active' && (
          <>
            <View style={{ backgroundColor: colors.card, borderRadius: radius.lg, padding: 16, marginBottom: 12 }}>
              <Text style={{ fontSize: 34, fontWeight: '800', color: colors.text }}>
                {remaining !== null ? (remaining >= 1000 ? `${(remaining / 1000).toFixed(1)} km` : `${remaining} m`) : '--'}
                <Text style={{ fontSize: 15, fontWeight: '500', color: colors.muted }}> left</Text>
              </Text>
              <Text style={[type.small, { marginTop: 4 }]}>Walked {walked} m · Reward {coins} coins</Text>
            </View>
            <Button label="Skip this spot" variant="outline" onPress={reset} />
            <Text style={[type.small, { marginTop: 4 }]}>
              Raasta unsafe lage ya destination pani/private jagah par ho to Skip karo. Raat mein challenge mat karo.
            </Text>
          </>
        )}

        {status === 'arrived' && (
          <View style={{ backgroundColor: colors.successSoft, borderRadius: radius.lg, padding: 16, marginBottom: 12, alignItems: 'center' }}>
            <Ionicons name="flag" size={28} color={colors.success} />
            <Text style={{ color: colors.success, fontWeight: '800', fontSize: 18, marginTop: 6 }}>You made it!</Text>
            <Text style={[type.body, { marginVertical: 6 }]}>+{coins} coins ready</Text>
            <Button label={`Claim ${coins} coins`} onPress={claim} style={{ alignSelf: 'stretch', marginTop: 6 }} />
          </View>
        )}

        {status === 'claimed' && (
          <View style={{ alignItems: 'center' }}>
            <Text style={{ color: colors.success, fontWeight: '800', fontSize: 18, marginBottom: 12 }}>+{coins} coins added to wallet ✓</Text>
            <Button label="View wallet" onPress={() => router.replace('/(tabs)/wallet')} style={{ alignSelf: 'stretch' }} />
            <Button label="Done" variant="outline" onPress={() => router.back()} style={{ alignSelf: 'stretch', marginTop: 10 }} />
          </View>
        )}

        {!!note && <Text style={{ color: colors.danger, marginTop: 12, fontSize: 13 }}>{note}</Text>}
      </ScrollView>
    </SafeAreaView>

  )




}