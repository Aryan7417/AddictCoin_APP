import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PanResponder, Pressable, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/common/Button';
import { Header } from '@/components/common/Header';
import { SNAKE } from '@/constants/rewards';
import { Dir, GRID, GameState, OPPOSITE, newGame, speedFor, step } from '@/features/activities/snake-game/engine';
import { useSnakeStore } from '@/features/activities/snake-game/snakeStore';
import { useWalletStore } from '@/store/walletStore';
import { radius, spacing, useTheme } from '@/theme';

type Status = 'idle' | 'running' | 'paused' | 'over';

const COIN = '#F5B83D';
const COIN_EDGE = '#D9961F';

export default function SnakeGameScreen() {
  const { colors, type, isDark } = useTheme();
  const { width } = useWindowDimensions();
  const size = Math.min(width - spacing.lg * 2, 340);
  const cell = Math.floor(size / GRID);
  const boardSize = cell * GRID;

  const best = useSnakeStore((s) => s.best);
  const claimedToday = useSnakeStore((s) => s.claimedToday);
  const recordScore = useSnakeStore((s) => s.recordScore);
  const claim = useSnakeStore((s) => s.claim);
  const addEarning = useWalletStore((s) => s.addEarning);

  const gameRef = useRef<GameState>(newGame());
  const queued = useRef<Dir | null>(null);
  const [, setTick] = useState(0);
  const [status, setStatus] = useState<Status>('idle');
  const [claimed, setClaimed] = useState(false);

  const game = gameRef.current;
  const remainingCap = Math.max(0, SNAKE.dailyCap - claimedToday);
  const earnable = Math.min(Math.floor(game.score / SNAKE.pointsPerCoin), remainingCap);

  // Ek step chalao
  const tick = useCallback(() => {
    const g = gameRef.current;
    const dir = queued.current ?? g.dir;
    queued.current = null;
    const next = step(g, dir);
    gameRef.current = next;
    setTick((t) => t + 1);
    if (next.over) {
      setStatus('over');
      recordScore(next.score);
    }
  }, [recordScore]);

  // Game loop: har render ke baad agla step schedule hota hai
  useEffect(() => {
    if (status !== 'running') return;
    const id = setTimeout(tick, speedFor(gameRef.current.score));
    return () => clearTimeout(id);
  });

  const startNew = () => {
    gameRef.current = newGame();
    queued.current = null;
    setClaimed(false);
    setStatus('running');
    setTick((t) => t + 1);
  };

  const turn = (dir: Dir) => {
    if (status === 'idle') {
      setStatus('running');
    }
    if (status === 'paused' || status === 'over') return;
    const base = queued.current ?? gameRef.current.dir;
    if (dir === base || dir === OPPOSITE[base]) return;
    queued.current = dir;
  };

  const turnRef = useRef(turn);
  turnRef.current = turn;
  const tapRef = useRef(() => {});
  tapRef.current = () => {
    if (status === 'idle') setStatus('running');
    else if (status === 'paused') setStatus('running');
  };

  // Board par swipe
  const pan = useMemo(() => {
    let handled = false;
    return PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderGrant: () => { handled = false; },
      onPanResponderMove: (_, g) => {
        if (handled) return;
        if (Math.abs(g.dx) > 18 || Math.abs(g.dy) > 18) {
          handled = true;
          turnRef.current(Math.abs(g.dx) > Math.abs(g.dy) ? (g.dx > 0 ? 'right' : 'left') : g.dy > 0 ? 'down' : 'up');
        }
      },
      onPanResponderRelease: () => { if (!handled) tapRef.current(); },
    });
  }, []);

  const onClaim = () => {
    if (claimed || earnable <= 0) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    addEarning('Snake Game', `Reward claimed · ${time}`, earnable, 'game-controller-outline');
    claim(earnable);
    setClaimed(true);
  };

  const headColor = isDark ? '#D9D1FF' : '#3F2F8F';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <View style={{ paddingHorizontal: spacing.lg, paddingTop: spacing.sm }}>
        <Header />
        <Text style={type.h2}>Snake Game</Text>
        <Text style={[type.body, { marginTop: 2, marginBottom: 14 }]}>Play a little. Earn a little.</Text>

        {/* Stats */}
        <View style={{ flexDirection: 'row', gap: 10, marginBottom: 14 }}>
          {[
            { label: 'Score', value: String(game.score) },
            { label: 'Best', value: String(best) },
            { label: 'Coins', value: `+${earnable}` },
          ].map((s) => (
            <View key={s.label} style={{ flex: 1, backgroundColor: colors.card, borderRadius: radius.md, paddingVertical: 10, alignItems: 'center' }}>
              <Text style={{ fontSize: 20, fontWeight: '800', color: s.label === 'Coins' ? colors.primary : colors.text }}>{s.value}</Text>
              <Text style={type.small}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Board */}
        <View
          {...pan.panHandlers}
          style={{
            width: boardSize, height: boardSize, alignSelf: 'center',
            backgroundColor: colors.primarySoft, borderRadius: radius.md, overflow: 'hidden',
            borderWidth: 2, borderColor: colors.border,
          }}>
          {game.snake.map((p, i) => (
            <View
              key={i}
              style={{
                position: 'absolute', left: p.x * cell, top: p.y * cell, width: cell, height: cell,
                padding: 1,
              }}>
              <View style={{ flex: 1, borderRadius: i === 0 ? cell / 3 : cell / 4, backgroundColor: i === 0 ? headColor : colors.primary }} />
            </View>
          ))}

          {/* Food = coin */}
          <View style={{ position: 'absolute', left: game.food.x * cell, top: game.food.y * cell, width: cell, height: cell, padding: 2 }}>
            <View style={{ flex: 1, borderRadius: cell, backgroundColor: COIN, borderWidth: 2, borderColor: COIN_EDGE }} />
          </View>

          {/* Start / Pause overlay */}
          {(status === 'idle' || status === 'paused') && (
            <View style={{ ...overlay, backgroundColor: 'rgba(20,17,31,0.45)' }}>
              <Ionicons name={status === 'idle' ? 'game-controller-outline' : 'pause-circle-outline'} size={44} color="#fff" />
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16, marginTop: 8 }}>
                {status === 'idle' ? 'Swipe or tap to start' : 'Paused · tap to resume'}
              </Text>
            </View>
          )}

          {/* Game over overlay */}
          {status === 'over' && (
            <View style={{ ...overlay, backgroundColor: 'rgba(20,17,31,0.6)', padding: 20 }}>
              <View style={{ backgroundColor: colors.card, borderRadius: radius.lg, padding: 18, alignSelf: 'stretch', alignItems: 'center' }}>
                <Text style={type.h2}>Game over</Text>
                <Text style={[type.body, { marginTop: 4 }]}>Score {game.score} · Best {best}</Text>
                <Text style={{ color: colors.primary, fontWeight: '800', fontSize: 18, marginVertical: 10 }}>
                  {earnable > 0 ? `+${earnable} coins` : remainingCap === 0 ? 'Daily limit reached' : 'Score 10+ to earn coins'}
                </Text>
                {earnable > 0 && (
                  <Button
                    small
                    label={claimed ? 'Claimed ✓' : `Claim ${earnable} coins`}
                    onPress={onClaim}
                    disabled={claimed}
                    style={{ alignSelf: 'stretch', marginBottom: 8 }}
                  />
                )}
                <Button small label="Play again" variant="soft" onPress={startNew} style={{ alignSelf: 'stretch' }} />
              </View>
            </View>
          )}
        </View>

        {/* Pause + D-pad */}
        <View style={{ alignItems: 'center', marginTop: 14 }}>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <PadButton icon="chevron-up" onPress={() => turn('up')} />
          </View>
          <View style={{ flexDirection: 'row', gap: 10, marginVertical: 10 }}>
            <PadButton icon="chevron-back" onPress={() => turn('left')} />
            <PadButton
              icon={status === 'running' ? 'pause' : 'play'}
              onPress={() => {
                if (status === 'running') setStatus('paused');
                else if (status === 'paused' || status === 'idle') setStatus('running');
              }}
              accent
            />
            <PadButton icon="chevron-forward" onPress={() => turn('right')} />
          </View>
          <PadButton icon="chevron-down" onPress={() => turn('down')} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const overlay = {
  position: 'absolute' as const, left: 0, right: 0, top: 0, bottom: 0,
  alignItems: 'center' as const, justifyContent: 'center' as const,
};

function PadButton({ icon, onPress, accent }: { icon: React.ComponentProps<typeof Ionicons>['name']; onPress: () => void; accent?: boolean }) {
  const { colors, isDark } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        width: 56, height: 56, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center',
        backgroundColor: accent ? colors.primary : colors.card, opacity: pressed ? 0.7 : 1,
      })}>
      <Ionicons name={icon} size={24} color={accent ? (isDark ? '#14111F' : '#fff') : colors.primary} />
    </Pressable>
  );
}