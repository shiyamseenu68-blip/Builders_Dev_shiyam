const TIERS = [
  {
    range: '\u20B910,000 \u2013 \u20B920,000',
    name: 'Starter',
    tagline: 'Perfect for small businesses getting online',
    features: [
      '3-page responsive website',
      'Modern, clean design',
      'Mobile-optimized layout',
      'Contact form integration',
      'Basic SEO setup',
      '1 round of revisions',
      '5-day delivery',
    ],
    highlight: false,
  },
  {
    range: '\u20B920,000 \u2013 \u20B930,000',
    name: 'Professional',
    tagline: 'For growing brands that need more',
    features: [
      '7-page responsive website',
      'Custom premium design',
      'Motion & scroll animations',
      'CMS integration',
      'Advanced SEO optimization',
      'Social media integration',
      '3 rounds of revisions',
      '10-day delivery',
    ],
    highlight: true,
  },
  {
    range: '\u20B930,000 \u2013 \u20B940,000',
    name: 'Business',
    tagline: 'Full-featured web presence for serious brands',
    features: [
      '12-page responsive website',
      'Bespoke cinematic design',
      'Advanced motion design',
      'E-commerce integration (up to 50 products)',
      'Performance optimization',
      'Analytics & tracking setup',
      'Priority support',
      'Unlimited revisions',
      '15-day delivery',
    ],
    highlight: false,
  },
  {
    range: '\u20B940,000 \u2013 \u20B950,000',
    name: 'Premium',
    tagline: 'The complete digital experience',
    features: [
      'Unlimited pages',
      'World-class custom design',
      'Full cinematic motion suite',
      'Full e-commerce platform',
      'Custom web application features',
      'API integrations',
      'Dedicated project manager',
      'Post-launch support (3 months)',
      'Unlimited revisions',
      '30-day delivery',
    ],
    highlight: false,
  },
];

export default function PricingSection() {
  return (
    <section className="relative min-h-screen w-full flex items-center py-20 sm:py-24 px-5 sm:px-6">
      <div className="max-w-7xl mx-auto w-full">
        <div className="mb-12 sm:mb-16 text-center">
          <div className="text-xs tracking-[0.3em] uppercase text-accent-cyan mb-4">Pricing</div>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-2xl">
            Transparent Pricing
          </h2>
          <p className="mt-4 text-white/50 max-w-xl mx-auto">
            Choose the package that fits your vision. Every tier includes our commitment to quality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {TIERS.map((tier) => (
            <div
              key={tier.name}
              className={`group relative p-6 sm:p-8 rounded-2xl backdrop-blur-md border transition-all duration-500 hover:-translate-y-2 ${
                tier.highlight
                  ? 'bg-gradient-to-b from-accent-cyan/10 to-black/50 border-accent-cyan/50 shadow-2xl shadow-accent-cyan/10'
                  : 'bg-black/40 border-white/15 hover:border-white/30'
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent-cyan text-ink text-xs font-bold tracking-wider uppercase">
                  Most Popular
                </div>
              )}

              <div className="mb-2">
                <h3 className="text-2xl font-bold text-white">{tier.name}</h3>
                <p className="text-white/40 text-xs mt-1">{tier.tagline}</p>
              </div>

              <div className="my-6 pb-6 border-b border-white/10">
                <div className="text-lg font-semibold text-accent-cyan">{tier.range}</div>
              </div>

              <ul className="space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-white/60">
                    <svg className="w-4 h-4 text-accent-cyan mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/918668098302"
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 block text-center px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ${
                  tier.highlight
                    ? 'bg-accent-cyan text-ink hover:bg-white'
                    : 'border border-white/20 text-white hover:bg-white/10'
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
