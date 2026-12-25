import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import arrivalImg from '../assets/images/aventador_arrival_1798204050101.jpg';
import trackingImg from '../assets/images/aventador_tracking_v2_1798204078937.jpg';
import passbyImg from '../assets/images/aventador_passby_1798204054417.jpg';
import './cinematic-intro.css';

interface CinematicIntroProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

const DESKTOP_REVEAL_MS = 5050;
const DESKTOP_DONE_MS = 6200;
const MOBILE_REVEAL_MS = 2700;
const MOBILE_DONE_MS = 3500;

/**
 * Synthesizes a smooth V12-style rising engine rev, upshift, and Doppler pass-by
 * using Web Audio API so zero external audio files are required.
 */
function startEngineAudio(durationSec: number): () => void {
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return () => {};

  const ctx = new AudioCtx();
  const now = ctx.currentTime;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.16, now + 0.5);
  master.gain.linearRampToValueAtTime(0.24, now + durationSec * 0.62);
  master.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(160, now);
  filter.frequency.exponentialRampToValueAtTime(520, now + durationSec * 0.35);
  filter.frequency.exponentialRampToValueAtTime(1150, now + durationSec * 0.62);
  filter.frequency.exponentialRampToValueAtTime(240, now + durationSec);
  filter.Q.setValueAtTime(2.6, now);

  const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
  if (panner) {
    panner.pan.setValueAtTime(-0.35, now);
    panner.pan.linearRampToValueAtTime(0.0, now + durationSec * 0.5);
    panner.pan.linearRampToValueAtTime(0.65, now + durationSec * 0.9);
  }

  // Harmonic cluster emulating a high-revving V12 note
  const freqs = [
    { start: 68, peak: 215, end: 112, type: 'sawtooth' as OscillatorType, gain: 0.45 },
    { start: 102, peak: 322, end: 168, type: 'sawtooth' as OscillatorType, gain: 0.32 },
    { start: 136, peak: 430, end: 224, type: 'triangle' as OscillatorType, gain: 0.35 },
    { start: 204, peak: 645, end: 336, type: 'sine' as OscillatorType, gain: 0.16 },
  ];

  const oscs: OscillatorNode[] = [];
  freqs.forEach(({ start, peak, end, type, gain: level }) => {
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(start, now);
    // Arrival rumble -> aggressive pull -> brief upshift dip -> peak pass-by -> Doppler drop
    osc.frequency.exponentialRampToValueAtTime(peak * 0.62, now + durationSec * 0.34);
    osc.frequency.exponentialRampToValueAtTime(peak * 0.48, now + durationSec * 0.4);
    osc.frequency.exponentialRampToValueAtTime(peak, now + durationSec * 0.68);
    osc.frequency.exponentialRampToValueAtTime(end, now + durationSec);

    oscGain.gain.setValueAtTime(level, now);
    osc.connect(oscGain);
    oscGain.connect(filter);
    osc.start(now);
    osc.stop(now + durationSec + 0.1);
    oscs.push(osc);
  });

  // Subtle asphalt/wind rush noise for the pass-by
  const bufferSize = Math.floor(ctx.sampleRate * durationSec);
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const channel = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i += 1) {
    channel[i] = Math.random() * 2 - 1;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.frequency.setValueAtTime(320, now);
  noiseFilter.frequency.exponentialRampToValueAtTime(1400, now + durationSec * 0.72);
  noiseFilter.Q.setValueAtTime(1.1, now);
  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.001, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.09, now + durationSec * 0.68);
  noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(master);
  noise.start(now);

  filter.connect(master);
  if (panner) {
    master.connect(panner);
    panner.connect(ctx.destination);
  } else {
    master.connect(ctx.destination);
  }

  return () => {
    try {
      const stopAt = ctx.currentTime;
      master.gain.cancelScheduledValues(stopAt);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), stopAt);
      master.gain.exponentialRampToValueAtTime(0.0001, stopAt + 0.15);
      setTimeout(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
          } catch {
            // already stopped
          }
        });
        ctx.close().catch(() => {});
      }, 180);
    } catch {
      ctx.close().catch(() => {});
    }
  };
}

export default function CinematicIntro({
  onRevealStart,
  onComplete,
}: CinematicIntroProps) {
  const [phase, setPhase] = useState<'playing' | 'exiting' | 'skipping'>('playing');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 768px)').matches
      : false
  );

  const stopAudioRef = useRef<(() => void) | null>(null);
  const finishedRef = useRef(false);
  const revealTriggeredRef = useRef(false);
  const startTimeRef = useRef<number>(Date.now());

  const finishIntro = useCallback(
    (immediate = false) => {
      if (finishedRef.current) return;
      finishedRef.current = true;

      if (stopAudioRef.current) {
        stopAudioRef.current();
        stopAudioRef.current = null;
      }

      if (!revealTriggeredRef.current) {
        revealTriggeredRef.current = true;
        onRevealStart();
      }

      if (immediate) {
        onComplete();
      } else {
        setPhase('skipping');
        window.setTimeout(onComplete, 480);
      }
    },
    [onComplete, onRevealStart]
  );

  const handleToggleSound = () => {
    if (soundEnabled) {
      if (stopAudioRef.current) {
        stopAudioRef.current();
        stopAudioRef.current = null;
      }
      setSoundEnabled(false);
      return;
    }

    const totalMs = isMobile ? MOBILE_DONE_MS : DESKTOP_DONE_MS;
    const elapsedMs = Date.now() - startTimeRef.current;
    const remainingSec = Math.max(1.2, (totalMs - elapsedMs) / 1000);
    stopAudioRef.current = startEngineAudio(remainingSec);
    setSoundEnabled(true);
  };

  useEffect(() => {
    startTimeRef.current = Date.now();
    const revealMs = isMobile ? MOBILE_REVEAL_MS : DESKTOP_REVEAL_MS;
    const doneMs = isMobile ? MOBILE_DONE_MS : DESKTOP_DONE_MS;

    const revealTimer = window.setTimeout(() => {
      if (!revealTriggeredRef.current && !finishedRef.current) {
        revealTriggeredRef.current = true;
        onRevealStart();
        setPhase('exiting');
      }
    }, revealMs);

    const doneTimer = window.setTimeout(() => {
      finishIntro(true);
    }, doneMs);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishIntro(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', handleKeyDown);
      if (stopAudioRef.current) {
        stopAudioRef.current();
        stopAudioRef.current = null;
      }
    };
  }, [finishIntro, isMobile, onRevealStart]);

  return (
    <div
      className={`cinema-intro ${isMobile ? 'is-mobile' : ''} ${phase === 'exiting' ? 'is-exiting' : ''} ${phase === 'skipping' ? 'is-exiting is-skipping' : ''}`}
      role="dialog"
      aria-label="Cinematic introduction sequence"
      aria-modal="false"
    >
      {/* Scene 1: Pitch-dark arrival with approaching headlights */}
      <div className="cinema-shot shot-arrival" aria-hidden="true">
        <img
          src={arrivalImg}
          alt=""
          className="cinema-img img-arrival"
          decoding="async"
          loading="eager"
        />
        <div className="headlight-bloom" />
      </div>

      {/* Scene 2: Low-angle tracking acceleration (desktop/tablet) */}
      {!isMobile && (
        <div className="cinema-shot shot-tracking" aria-hidden="true">
          <img
            src={trackingImg}
            alt=""
            className="cinema-img img-tracking"
            decoding="async"
            loading="eager"
          />
          <div className="anamorphic-streak" />
        </div>
      )}

      {/* Scene 3: Pass-by motion blur sweeping into the hero background */}
      <div className="cinema-shot shot-passby" aria-hidden="true">
        <img
          src={passbyImg}
          alt=""
          className="cinema-img img-passby"
          decoding="async"
          loading="eager"
        />
      </div>

      {/* Cinematic flash & transition veil matching Vice City sunset tones */}
      <div className="cinema-transition-flash" aria-hidden="true" />
      <div className="cinema-letterbox-top" aria-hidden="true" />
      <div className="cinema-letterbox-bottom" aria-hidden="true" />

      {/* Top Controls: Optional Engine Sound + Visible Skip Intro */}
      <div className="cinema-controls">
        <button
          type="button"
          className="cinema-ctrl-btn"
          onClick={handleToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute engine sound' : 'Enable engine sound'}
        >
          {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          <span>{soundEnabled ? 'Sound On' : 'Engine Audio'}</span>
        </button>

        <button
          type="button"
          className="cinema-ctrl-btn cinema-skip-btn"
          onClick={() => finishIntro(false)}
          aria-label="Skip intro sequence"
        >
          <span>Skip Intro</span>
        </button>
      </div>

      {/* Minimal Bottom Progress Hairline */}
      <div className="cinema-progress-track" aria-hidden="true">
        <div className="cinema-progress-fill" />
      </div>
    </div>
  );
}
