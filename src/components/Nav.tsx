import { useState, useEffect } from 'react';

interface NavProps {
  onNav: (index: number) => void;
}

const SECTIONS = ['Home', 'Services', 'Work', 'Why Us', 'Pricing', 'Contact'];

export default function Nav({ onNav }: NavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (i: number) => {
    onNav(i);
    setMobileOpen(false);
  };

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-6 md:px-12 py-4 md:py-5 backdrop-blur-sm bg-black/20">
        <button onClick={() => handleNav(0)} className="flex items-center gap-2">
          <span className="text-base sm:text-lg font-bold tracking-tight text-white">
            SHIYAM<span className="text-accent-cyan"> STUDIO</span>
          </span>
          <span className="hidden md:inline text-xs text-white/40 font-medium tracking-wider uppercase ml-1">
            Builds
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {SECTIONS.map((label, i) => (
            <button
              key={label}
              onClick={() => handleNav(i)}
              className="px-4 py-2 text-sm font-medium rounded-full text-white/50 hover:text-white hover:bg-white/5 transition-all duration-300"
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/918668098302"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-block text-sm font-medium px-5 py-2 rounded-full bg-white text-ink hover:bg-accent-cyan hover:text-ink transition-all duration-300"
          >
            Get Started
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden flex flex-col items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-white/5"
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'translate-y-[3px] rotate-45' : '-translate-y-1'}`} />
            <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`block w-5 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? '-translate-y-[3px] -rotate-45' : 'translate-y-1'}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden flex flex-col items-center justify-center bg-ink/95 backdrop-blur-xl transition-all duration-500 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center gap-2">
          {SECTIONS.map((label, i) => (
            <button
              key={label}
              onClick={() => handleNav(i)}
              className="px-8 py-4 text-2xl font-semibold text-white/70 hover:text-white transition-colors duration-300"
            >
              {label}
            </button>
          ))}
          <a
            href="https://wa.me/918668098302"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 px-8 py-3.5 rounded-full bg-white text-ink font-medium text-base hover:bg-accent-cyan transition-all duration-300"
          >
            Get Started
          </a>
        </div>
      </div>
    </>
  );
}
