const SERVICES = [
  { title: 'Web Design', desc: 'Pixel-perfect interfaces crafted with intention, precision, and a relentless focus on user experience.', icon: 'M4 4h16v16H4z' },
  { title: 'Web Development', desc: 'Modern, performant code built to scale — React, Next.js, and cutting-edge frameworks.', icon: 'M8 9l3 3-3 3m5 0h6' },
  { title: 'Motion & Animation', desc: 'Fluid, cinematic animations that respond to every interaction and bring brands to life.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  { title: 'Branding', desc: 'Identity systems that make your brand unforgettable across every touchpoint.', icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z' },
  { title: 'E-Commerce', desc: 'Conversion-optimized online stores that turn visitors into loyal customers.', icon: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z' },
  { title: 'SEO & Strategy', desc: 'Data-driven roadmaps that align design with business goals and rank you higher.', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
];

export default function ServicesSection() {
  return (
    <section className="relative min-h-screen w-full flex items-center py-20 sm:py-24 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-12 sm:mb-16 text-center">
          <div className="text-xs tracking-[0.3em] uppercase text-accent-cyan mb-4">What We Do</div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-2xl">
            Services Built for Impact
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto text-sm sm:text-base">
            From concept to launch, we deliver end-to-end web solutions that elevate your brand.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group p-6 sm:p-8 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15 hover:border-accent-cyan/40 hover:bg-black/50 transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 flex items-center justify-center mb-5 group-hover:bg-accent-cyan/20 transition-all duration-500">
                <svg className="w-6 h-6 text-accent-cyan" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={s.icon} />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">{s.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
