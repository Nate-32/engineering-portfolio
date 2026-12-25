import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { assetUrl } from '../data/portfolioData';
import './cinematic-intro.css';

interface CinematicIntroProps {
  onRevealStart: () => void;
  onComplete: () => void;
}

const APPEAR_HOLD_MS = 900;
const FLY_DURATION_MS = 920;
const SKIP_MS = 260;

/**
 * Computes the exact center-stage transform relative to the real hero <h1> rect.
 */
function measureFlight(target: HTMLImageElement) {
  const rect = target.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return null;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isMobile = vw <= 768;

  const heroCenterX = rect.left + rect.width * 0.5;
  const heroCenterY = rect.top + rect.height * 0.5;
  const desiredCenterWidth = isMobile
    ? Math.min(vw * 0.88, rect.width * 1.12)
    : Math.min(vw * 0.62, 760, rect.width * 1.38);

  const startScale = Math.max(1.02, desiredCenterWidth / rect.width);

  return {
    top: rect.top,
    left: rect.left,
    width: rect.width,
    height: rect.height,
    startDx: vw * 0.5 - heroCenterX,
    startDy: vh * 0.5 - heroCenterY,
    startScale,
  };
}

export default function CinematicIntro({
  onRevealStart,
  onComplete,
}: CinematicIntroProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<'appear' | 'moving' | 'skipping'>('appear');

  const finishedRef = useRef(false);
  const revealTriggeredRef = useRef(false);
  const holdTimerRef = useRef<number | null>(null);
  const doneTimerRef = useRef<number | null>(null);
  const animRef = useRef<Animation | null>(null);

  const finishIntro = useCallback(
    (skip = false) => {
      if (finishedRef.current) return;
      finishedRef.current = true;

      if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
      if (doneTimerRef.current !== null) window.clearTimeout(doneTimerRef.current);
      if (animRef.current) {
        animRef.current.cancel();
        animRef.current = null;
      }

      if (!revealTriggeredRef.current) {
        revealTriggeredRef.current = true;
        onRevealStart();
      }

      if (skip) {
        setPhase('skipping');
        window.setTimeout(onComplete, SKIP_MS);
      } else {
        onComplete();
      }
    },
    [onComplete, onRevealStart]
  );

  // Place outer wrapper at exact hero headline coords & hold it centered before flight
  useLayoutEffect(() => {
    const outer = outerRef.current;
    const target = document.querySelector<HTMLImageElement>('.hero-headline-img');
    if (!outer || !target) return;

    const m = measureFlight(target);
    if (!m) return;

    outer.style.top = `${m.top}px`;
    outer.style.left = `${m.left}px`;
    outer.style.width = `${m.width}px`;
    outer.style.height = `${m.height}px`;
    outer.style.transform = `translate3d(${m.startDx}px, ${m.startDy}px, 0) scale(${m.startScale})`;
  }, []);

  useEffect(() => {
    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    holdTimerRef.current = window.setTimeout(() => {
      if (finishedRef.current) return;

      const outer = outerRef.current;
      const target = document.querySelector<HTMLImageElement>('.hero-headline-img');

      if (!outer || !target) {
        finishIntro(false);
        return;
      }

      // Re-measure right at departure so even late font loads land pixel-perfectly
      const m = measureFlight(target);
      if (!m) {
        finishIntro(false);
        return;
      }

      outer.style.top = `${m.top}px`;
      outer.style.left = `${m.left}px`;
      outer.style.width = `${m.width}px`;
      outer.style.height = `${m.height}px`;

      const startTransform = `translate3d(${m.startDx}px, ${m.startDy}px, 0) scale(${m.startScale})`;
      const endTransform = 'translate3d(0px, 0px, 0) scale(1)';

      if (!revealTriggeredRef.current) {
        revealTriggeredRef.current = true;
        onRevealStart();
      }
      setPhase('moving');

      // Pure GPU-composited Web Animation API flight — zero CSS animation/transition conflict
      if (typeof outer.animate === 'function') {
        const anim = outer.animate(
          [
            { transform: startTransform },
            { transform: endTransform },
          ],
          {
            duration: FLY_DURATION_MS,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'forwards',
          }
        );
        animRef.current = anim;
        anim.onfinish = () => {
          finishIntro(false);
        };
        // Safety fallback in case tab is backgrounded
        doneTimerRef.current = window.setTimeout(() => finishIntro(false), FLY_DURATION_MS + 180);
      } else {
        outer.style.transition = `transform ${FLY_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;
        outer.style.transform = endTransform;
        doneTimerRef.current = window.setTimeout(() => finishIntro(false), FLY_DURATION_MS + 40);
      }
    }, APPEAR_HOLD_MS);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        finishIntro(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
      if (doneTimerRef.current !== null) window.clearTimeout(doneTimerRef.current);
      if (animRef.current) {
        animRef.current.cancel();
        animRef.current = null;
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [finishIntro, onRevealStart]);

  return (
    <div
      className={`text-intro is-${phase}`}
      role="dialog"
      aria-label="Portfolio intro animation"
      aria-modal="false"
    >
      <div className="text-intro-backdrop" aria-hidden="true">
        <div className="text-intro-glow" />
      </div>

      {/* Outer element handles pure flight; inner image handles pure pop-in appearance */}
      <div ref={outerRef} className="text-intro-flyer" aria-hidden="true">
        <img
          src={assetUrl('assets/aistudio/image_552f533c.png')}
          alt=""
          className="text-intro-img"
          decoding="sync"
          loading="eager"
          referrerPolicy="no-referrer"
        />
      </div>

      <button
        type="button"
        className="text-intro-skip"
        onClick={() => finishIntro(true)}
        aria-label="Skip intro animation"
      >
        Skip
      </button>
    </div>
  );
}
