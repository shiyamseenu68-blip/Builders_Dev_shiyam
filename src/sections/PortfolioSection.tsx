const PROJECTS = [
  { title: 'Aurora Finance', tag: 'Web · Motion', img: 'https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg?auto=compress&w=600' },
  { title: 'Nimbus Cloud', tag: 'Branding · UI', img: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&w=600' },
  { title: 'Vertex Studio', tag: '3D · Visual', img: 'https://images.pexels.com/photos/7988079/pexels-photo-7988079.jpeg?auto=compress&w=600' },
  { title: 'Pulse Health', tag: 'Web · Strategy', img: 'https://images.pexels.com/photos/7437483/pexels-photo-7437483.jpeg?auto=compress&w=600' },
  { title: 'Orbit Labs', tag: 'Dev · Motion', img: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&w=600' },
  { title: 'Lumen AI', tag: 'UI · Branding', img: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&w=600' },
];

export default function PortfolioSection() {
  return (
    <section className="relative min-h-screen w-full flex items-center py-20 sm:py-24 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-12 sm:mb-16 text-center">
          <div className="text-xs tracking-[0.3em] uppercase text-accent-cyan mb-4">Selected Work</div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-2xl">
            Projects We're Proud Of
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {PROJECTS.map((p) => (
            <div key={p.title} className="group relative overflow-hidden rounded-2xl border border-white/10">
              <img src={p.img} alt={p.title} className="w-full h-56 sm:h-64 object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <div className="text-xs text-accent-cyan tracking-wider mb-1">{p.tag}</div>
                <h3 className="text-xl font-semibold text-white">{p.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
