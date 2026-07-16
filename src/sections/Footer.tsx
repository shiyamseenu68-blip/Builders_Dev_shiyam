export default function Footer() {
  return (
    <footer className="relative z-10 py-10 sm:py-12 px-5 sm:px-6 border-t border-white/10 backdrop-blur-sm bg-black/40">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <div className="text-base sm:text-lg font-bold text-white">
            SHIYAM<span className="text-accent-cyan"> STUDIO</span>
            <span className="text-xs text-white/40 font-medium tracking-wider uppercase ml-2">Builds</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-white/40">
            <a href="tel:+918668098302" className="hover:text-white/70 transition-colors">+91 86680 98302</a>
            <a href="https://wa.me/918668098302" target="_blank" rel="noopener noreferrer" className="hover:text-white/70 transition-colors">WhatsApp</a>
            <a href="mailto:shiyamdev@gmail.com" className="hover:text-white/70 transition-colors">shiyamdev@gmail.com</a>
          </div>
        </div>
        <div className="pt-8 border-t border-white/5 text-center text-white/30 text-sm">
          © 2026 Shiyam Studio Builds. Crafted with precision.
        </div>
      </div>
    </footer>
  );
}
