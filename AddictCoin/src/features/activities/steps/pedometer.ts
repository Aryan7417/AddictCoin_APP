import { useEffect, useState } from 'react';
import { Pedometer } from 'expo-sensors';
import { useStepsStore } from './stepsStores';

type Sensor = 'checking' | 'ok' | 'denied' | 'unavailable';

let started = false;
let lastCount = 0;
let status: Sensor = 'checking';
const listeners = new Set<(s: Sensor) => void>();

const setStatus = (s: Sensor) => {
  status = s;
  listeners.forEach((l) => l(s));
};

async function start() {
  if (started) return;
  started = true;

  const available = await Pedometer.isAvailableAsync();
  if (!available) { started = false; return setStatus('unavailable'); }

  const perm = await Pedometer.requestPermissionsAsync();
  if (!perm.granted) { started = false; return setStatus('denied'); }

  setStatus('ok');
  Pedometer.watchStepCount((r) => {
    const delta = r.steps - lastCount;
    lastCount = r.steps;
    if (delta > 0) useStepsStore.getState().addSteps(delta);
  });
}

// Kisi bhi screen mein ek line: const sensor = usePedometer();
export function usePedometer() {
  const [s, setS] = useState<Sensor>(status);
  useEffect(() => {
    listeners.add(setS);
    start();
    setS(status);
    return () => { listeners.delete(setS); };
  }, []);
  return s;
}