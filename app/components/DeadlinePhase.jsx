'use client';

import { useSyncExternalStore } from 'react';
import { MINUTE, phaseAt } from '../lib/deadlines';

function subscribe(onTick) {
  const id = setInterval(onTick, 15_000);
  return () => clearInterval(id);
}

// Changes once per minute. Null on the server and while hydrating, so the first
// paint always matches the server HTML.
export function useNow() {
  return useSyncExternalStore(
    subscribe,
    () => Math.floor(Date.now() / MINUTE) * MINUTE,
    () => null,
  );
}

// Shows `regular`, `extended` or `closed` depending on the visitor's clock.
// `initialPhase` is what the server rendered, used until the browser takes over.
export default function DeadlinePhase({ initialPhase, regular, extended, closed }) {
  const now = useNow();
  const phase = now === null ? initialPhase : phaseAt(now);
  return phase === 'regular' ? regular : phase === 'extended' ? extended : closed;
}
