import { useEffect, useState } from 'react';
import { countdownParts, eventStartTimes } from './event-clock';
import type { WeddingEvent } from './invitation';

export function EventCountdown({ event }: { event: WeddingEvent }) {
  const [now, setNow] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    setNow(Date.now());
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  useEffect(() => {
    if (!playing) return;
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [playing]);
  if (now === null) return <div className="event-countdown">Preparing your countdown…</div>;
  const remaining = countdownParts(eventStartTimes[event.id], now);
  if (remaining.started) return <div className="event-countdown event-started">The celebration has begun. Here’s to beautiful memories!</div>;
  return <div className="event-countdown" role="group" aria-label={`${event.title} countdown`}>
    <span className="countdown-heading">COUNTING DOWN TO {event.title.toUpperCase()}</span>
    <div className="countdown-units" aria-live="off">
      {(['days', 'hours', 'minutes', 'seconds'] as const).map(unit => <div key={unit}><strong>{String(remaining[unit]).padStart(2, '0')}</strong><span>{unit}</span></div>)}
    </div>
    <div className="countdown-footnote"><span>Until {event.time} · California time</span><button type="button" onClick={() => setPlaying(value => !value)} aria-label={`${playing ? 'Pause' : 'Resume'} ${event.title} countdown`}>{playing ? 'Pause' : 'Resume'}</button></div>
  </div>;
}