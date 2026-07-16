const REASONS = [
  { num: '01', title: 'Scroll-First Design', desc: 'Every interaction is built around how people actually move through content.' },
  { num: '02', title: 'Frame-Perfect Motion', desc: 'Animations synced to scroll position with zero lag or stutter.' },
  { num: '03', title: 'Performance Obsessed', desc: 'Buttery 60fps experiences that never compromise on speed.' },
  { num: '04', title: 'End-to-End Craft', desc: 'From concept to deployment, every detail is considered and perfected.' },
];

export default function WhyChooseUsSection() {
  return (
    <section className="relative min-h-screen w-full flex items-center py-20 sm:py-24 px-5 sm:px-6">
      <div className="max-w-5xl mx-auto w-full">
        <div className="mb-12 sm:mb-16 text-center">
          <div className="text-xs tracking-[0.3em] uppercase text-accent-cyan mb-4">Why Shiyam Studio</div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-2xl">Built Different</h2>
        </div>
        <div className="space-y-4 sm:space-y-6">
          {REASONS.map((r) => (
            <div key={r.num} className="flex items-start gap-4 sm:gap-6 p-6 sm:p-8 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15 hover:bg-black/50 transition-all duration-500">
              <div className="text-2xl sm:text-3xl font-bold text-accent-cyan/60 tabular-nums">{r.num}</div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">{r.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
