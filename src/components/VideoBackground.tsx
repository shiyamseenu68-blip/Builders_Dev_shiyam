import { useEffect, useRef, useState } from 'react';
import { VIDEOS } from '../data/videos';

/**
 * Sequential background video player.
 *
 * Plays all videos one after another in a continuous loop. Uses a
 * dual-element crossfade: video A plays while video B preloads the
 * next clip, then we swap opacity when A ends. No black screens,
 * no flickering — the next video is always loaded before the
 * transition begins.
 */
export default function VideoBackground() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [phase, setPhase] = useState<'a' | 'b'>('a');

  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const a = videoARef.current;
    const b = videoBRef.current;
    if (!a || !b) return;

    const setupVideo = (v: HTMLVideoElement) => {
      v.muted = true;
      v.playsInline = true;
      v.preload = 'auto';
      v.loop = false;
      v.autoplay = false;
    };

    setupVideo(a);
    setupVideo(b);

    a.src = VIDEOS[0];
    a.load();

    const tryPlayA = () => {
      if (a.readyState >= 3) {
        a.play().catch(() => {
          const retry = () => a.play().catch(() => {});
          window.addEventListener('pointerdown', retry, { once: true });
          window.addEventListener('keydown', retry, { once: true });
        });
      }
    };

    a.addEventListener('canplay', tryPlayA, { once: true });
    tryPlayA();

    b.src = VIDEOS[1 % VIDEOS.length];
    b.load();
  }, []);

  useEffect(() => {
    const a = videoARef.current;
    const b = videoBRef.current;
    if (!a || !b) return;

    const onEndedA = () => {
      setActiveIndex((prev) => (prev + 1) % VIDEOS.length);
      setPhase('b');
      b.play().catch(() => {});

      const nextIdx = (activeIndex + 2) % VIDEOS.length;
      a.src = VIDEOS[nextIdx];
      a.load();
    };

    const onEndedB = () => {
      setActiveIndex((prev) => (prev + 1) % VIDEOS.length);
      setPhase('a');
      a.play().catch(() => {});

      const nextIdx = (activeIndex + 2) % VIDEOS.length;
      b.src = VIDEOS[nextIdx];
      b.load();
    };

    a.addEventListener('ended', onEndedA);
    b.addEventListener('ended', onEndedB);

    return () => {
      a.removeEventListener('ended', onEndedA);
      b.removeEventListener('ended', onEndedB);
    };
  }, [activeIndex, phase]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-ink">
      <video
        ref={videoARef}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
        style={{ opacity: phase === 'a' ? 1 : 0 }}
      />
      <video
        ref={videoBRef}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
        style={{ opacity: phase === 'b' ? 1 : 0 }}
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, rgba(5,5,5,0.5) 0%, rgba(5,5,5,0.3) 50%, rgba(5,5,5,0.6) 100%)',
        }}
      />
    </div>
  );
}
