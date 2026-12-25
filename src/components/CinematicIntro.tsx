import { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { assetUrl } from '../data/portfolioData';
import './cinematic-intro.css';

interface CinematicIntroProps {
  onRevealStart: () => void;
  onComplete: () => void;
  startWithSound?: boolean;
}

const EXIT_START_BEFORE_END_SEC = 1.65;
const FALLBACK_EXIT_MS = 8350;
const FALLBACK_DONE_MS = 10400;
const EXIT_SETTLE_MS = 1150;
const SKIP_SETTLE_MS = 460;

export default function CinematicIntro({
  onRevealStart,
  onComplete,
  startWithSound = false,
}: CinematicIntroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);

  const [phase, setPhase] = useState<'playing' | 'exiting' | 'skipping'>('playing');
  const [soundEnabled, setSoundEnabled] = useState(startWithSound);
  const [isReady, setIsReady] = useState(false);

  const finishedRef = useRef(false);
  const revealTriggeredRef = useRef(false);
  const exitTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (exitTimerRef.current !== null) {
      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
  };

  const triggerRevealExit = useCallback(() => {
    if (revealTriggeredRef.current || finishedRef.current) return;
    revealTriggeredRef.current = true;
    onRevealStart();
    setPhase('exiting');

    // Smoothly fade audio down as the whip-pan melts into the hero
    const video = videoRef.current;
    if (video && !video.muted && video.volume > 0) {
      const startVol = video.volume;
      const startTime = performance.now();
      const fadeAudio = (now: number) => {
        const t = Math.min(1, (now - startTime) / 900);
        if (videoRef.current) {
          videoRef.current.volume = Math.max(0, startVol * (1 - t));
        }
        if (t < 1 && !finishedRef.current) {
          window.requestAnimationFrame(fadeAudio);
        }
      };
      window.requestAnimationFrame(fadeAudio);
    }

    clearTimers();
    exitTimerRef.current = window.setTimeout(() => {
      if (!finishedRef.current) {
        finishedRef.current = true;
        onComplete();
      }
    }, EXIT_SETTLE_MS);
  }, [onComplete, onRevealStart]);

  const handleSkip = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearTimers();

    const video = videoRef.current;
    if (video) {
      video.pause();
    }

    if (!revealTriggeredRef.current) {
      revealTriggeredRef.current = true;
      onRevealStart();
    }

    setPhase('skipping');
    window.setTimeout(onComplete, SKIP_SETTLE_MS);
  }, [onComplete, onRevealStart]);

  const handleToggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.muted) {
      video.muted = false;
      video.volume = 0.85;
      setSoundEnabled(true);
      video.play().catch(() => {});
    } else {
      video.muted = true;
      setSoundEnabled(false);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.volume = 0.85;
    video.muted = !startWithSound;

    const attemptPlay = async () => {
      try {
        await video.play();
        if (startWithSound) setSoundEnabled(true);
      } catch {
        // Fallback to muted autoplay if browser blocks unmuted playback
        video.muted = true;
        setSoundEnabled(false);
        video.play().catch(() => {});
      }
    };
    attemptPlay();

    // Backup timers in case the video fails to load on an offline network
    const backupReveal = window.setTimeout(triggerRevealExit, FALLBACK_EXIT_MS);
    const backupDone = window.setTimeout(() => {
      if (!finishedRef.current) {
        finishedRef.current = true;
        if (!revealTriggeredRef.current) {
          revealTriggeredRef.current = true;
          onRevealStart();
        }
        onComplete();
      }
    }, FALLBACK_DONE_MS);

    let rafId = 0;
    const syncProgress = () => {
      if (finishedRef.current) return;
      const dur = video.duration;
      if (Number.isFinite(dur) && dur > 0) {
        const p = Math.min(1, Math.max(0, video.currentTime / dur));
        if (progressFillRef.current) {
          progressFillRef.current.style.transform = `scaleX(${p})`;
        }
        if (video.currentTime >= Math.max(0.5, dur - EXIT_START_BEFORE_END_SEC)) {
          window.clearTimeout(backupReveal);
          triggerRevealExit();
        }
      }
      rafId = window.requestAnimationFrame(syncProgress);
    };
    rafId = window.requestAnimationFrame(syncProgress);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleSkip();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(backupReveal);
      window.clearTimeout(backupDone);
      clearTimers();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleSkip, onComplete, onRevealStart, startWithSound, triggerRevealExit]);

  const videoSrc = assetUrl('video/aventador-intro.mp4');
  const posterSrc = assetUrl('video/aventador-poster.webp');

  return (
    <div
      className={`cinema-intro ${phase === 'exiting' ? 'is-exiting' : ''} ${phase === 'skipping' ? 'is-exiting is-skipping' : ''}`}
      role="dialog"
      aria-label="Cinematic introduction sequence"
      aria-modal="false"
    >
      <div className="cinema-video-stage" aria-hidden="true">
        <video
          ref={videoRef}
          className={`cinema-video ${isReady ? 'is-ready' : ''}`}
          src={videoSrc}
          poster={posterSrc}
          playsInline
          autoPlay
          muted={!startWithSound}
          preload="auto"
          onCanPlay={() => setIsReady(true)}
          onEnded={triggerRevealExit}
          onError={handleSkip}
        />
      </div>

      {/* Synchronized whip-pan optical slash + sunset haze melting into the hero */}
      <div className="cinema-whip-flash" aria-hidden="true" />
      <div className="cinema-whip-streak" aria-hidden="true" />

      {/* Sleek letterbox framing that sweeps open into the full portfolio viewport */}
      <div className="cinema-letterbox-top" aria-hidden="true" />
      <div className="cinema-letterbox-bottom" aria-hidden="true" />

      {/* Floating liquid-glass controls */}
      <div className="cinema-controls">
        <button
          type="button"
          className="cinema-ctrl-btn"
          onClick={handleToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute video sound' : 'Unmute video sound'}
        >
          {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          <span>{soundEnabled ? 'Sound On' : 'Unmute'}</span>
        </button>

        <button
          type="button"
          className="cinema-ctrl-btn cinema-skip-btn"
          onClick={handleSkip}
          aria-label="Skip intro sequence"
        >
          <span>Skip Intro</span>
        </button>
      </div>

      {/* Bottom progress hairline synced to video playback */}
      <div className="cinema-progress-track" aria-hidden="true">
        <div ref={progressFillRef} className="cinema-progress-fill" />
      </div>
    </div>
  );
}
