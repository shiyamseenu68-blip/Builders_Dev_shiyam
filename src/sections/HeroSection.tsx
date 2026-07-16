interface HeroProps {
  onNav: (index: number) => void;
}

export default function HeroSection({ onNav }: HeroProps) {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center px-5 sm:px-6">
      <div className="text-center max-w-5xl">
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-[10px] sm:text-xs tracking-[0.2em] uppercase text-white/80 mb-8 sm:mb-10">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
          Premium Web Development Studio
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-bold tracking-tight leading-[1.05] sm:leading-[1.02] text-white drop-shadow-2xl">
          We Build
          <br />
          <span className="bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent">
            Digital Experiences
          </span>
          <br />
          That Convert
        </h1>

        <p className="mt-8 sm:mt-10 text-base sm:text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed drop-shadow-lg">
          Shiyam Studio Builds crafts world-class websites and web applications
          that make brands unforgettable. Cinematic design, flawless performance.
        </p>

        <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onNav(4)}
            className="px-8 py-3.5 rounded-full bg-white text-ink font-medium text-sm hover:bg-accent-cyan transition-all duration-300 shadow-2xl"
          >
            View Pricing
          </button>
          <a
            href="https://wa.me/918668098302"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-full border border-white/30 text-white font-medium text-sm hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
          >
            WhatsApp Us
          </a>
        </div>

        <div className="mt-16 sm:mt-24 flex items-center justify-center gap-6 sm:gap-12 text-white/40">
          <div className="text-center">
            <div className="text-xl sm:text-2xl font-bold text-white">50+</div>
            <div className="text-[10px] sm:text-xs tracking-wider uppercase mt-1">Projects</div>
          </div>
          <div className="w-px h-8 sm:h-10 bg-white/10" />
          <div className="text-center">
            <div className="text-xl sm:text-2xl font-bold text-white">5+</div>
            <div className="text-[10px] sm:text-xs tracking-wider uppercase mt-1">Years</div>
          </div>
          <div className="w-px h-8 sm:h-10 bg-white/10" />
          <div className="text-center">
            <div className="text-xl sm:text-2xl font-bold text-white">100%</div>
            <div className="text-[10px] sm:text-xs tracking-wider uppercase mt-1">Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
}
