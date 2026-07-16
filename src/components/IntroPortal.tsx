import { useEffect, useRef, useState } from 'react';

interface IntroPortalProps {
  onDone: () => void;
}

export default function IntroPortal({ onDone }: IntroPortalProps) {
  const [stage, setStage] = useState(0);
  const [exiting, setExiting] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setStage(1), 200));
    timers.push(setTimeout(() => setStage(2), 1400));
    timers.push(setTimeout(() => {
      setExiting(true);
      setStage(3);
    }, 3200));
    timers.push(setTimeout(onDone, 4200));
    return () => timers.forEach(clearTimeout);
  }, [onDone]);

  const letters = 'SHIYAM'.split('');

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink transition-all duration-1000 ${
        exiting ? 'opacity-0 pointer-events-none scale-105' : 'opacity-100'
      }`}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(34,211,238,0.08) 0%, transparent 60%)',
        }}
      />

      <div className="relative flex items-center gap-1 md:gap-2">
        {letters.map((letter, i) => (
          <span
            key={i}
            className="text-4xl sm:text-5xl md:text-8xl font-bold tracking-tight text-white"
            style={{
              opacity: stage >= 1 ? 1 : 0,
              transform: stage >= 1 ? 'translateY(0)' : 'translateY(40px)',
              transition: 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
              transitionDelay: `${i * 80}ms`,
            }}
          >
            {letter}
          </span>
        ))}
        <div
          className="flex items-center gap-1 md:gap-2 ml-2 md:ml-4"
          style={{
            opacity: stage >= 1 ? 1 : 0,
            transform: stage >= 1 ? 'translateX(0)' : 'translateX(-20px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
            transitionDelay: '600ms',
          }}
        >
          <span className="text-4xl sm:text-5xl md:text-8xl font-bold tracking-tight bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent">
            STUDIO
          </span>
        </div>
      </div>

      <div
        className="mt-6 h-px bg-gradient-to-r from-transparent via-accent-cyan to-transparent"
        style={{
          width: stage >= 2 ? '200px' : '0px',
          transition: 'width 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
          transitionDelay: '200ms',
        }}
      />

      <div
        className="mt-6 text-white/40 text-xs sm:text-sm md:text-base tracking-[0.3em] sm:tracking-[0.4em] uppercase"
        style={{
          opacity: stage >= 2 ? 1 : 0,
          transform: stage >= 2 ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
          transitionDelay: '400ms',
        }}
      >
        Premium Web Development Builds
      </div>

      <div
        className="absolute bottom-20 flex flex-col items-center gap-3"
        style={{
          opacity: stage >= 1 && !exiting ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }}
      >
        <div className="w-32 h-px bg-white/10 overflow-hidden rounded-full">
          <div
            className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan"
            style={{
              width: stage >= 2 ? '100%' : '0%',
              transition: 'width 2s ease-in-out',
            }}
          />
        </div>
        <div className="text-white/30 text-xs tracking-[0.3em] uppercase">Loading Experience</div>
      </div>
    </div>
  );
}
