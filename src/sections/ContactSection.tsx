export default function ContactSection() {
  return (
    <section className="relative min-h-screen w-full flex items-center py-20 sm:py-24 px-5 sm:px-6">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12 sm:mb-16">
          <div className="text-xs tracking-[0.3em] uppercase text-accent-cyan mb-4">Get In Touch</div>
          <h2 className="text-3xl sm:text-4xl md:text-7xl font-bold tracking-tight text-white drop-shadow-2xl mb-6">
            Let's Build Something
            <br />
            <span className="bg-gradient-to-r from-accent-blue via-accent-purple to-accent-cyan bg-clip-text text-transparent">
              Extraordinary
            </span>
          </h2>
          <p className="text-white/60 text-base sm:text-lg max-w-xl mx-auto">
            Have a project in mind? Reach out and let's start a conversation. We respond within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mb-10 sm:mb-12">
          <a
            href="tel:+918668098302"
            className="group p-6 sm:p-8 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15 hover:border-accent-cyan/40 hover:bg-black/50 transition-all duration-500 text-center"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent-cyan/10 flex items-center justify-center mx-auto mb-4 sm:mb-5 group-hover:bg-accent-cyan/20 transition-all duration-500">
              <svg className="w-6 h-6 sm:w-7 sm:h-7 text-accent-cyan" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div className="text-xs tracking-wider uppercase text-white/40 mb-2">Phone</div>
            <div className="text-white font-medium text-sm sm:text-base">+91 86680 98302</div>
          </a>

          <a
            href="https://wa.me/918668098302"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 sm:p-8 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15 hover:border-accent-cyan/40 hover:bg-black/50 transition-all duration-500 text-center"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent-cyan/10 flex items-center justify-center mx-auto mb-4 sm:mb-5 group-hover:bg-accent-cyan/20 transition-all duration-500">
              <svg className="w-6 h-6 sm:w-7 sm:h-7 text-accent-cyan" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div className="text-xs tracking-wider uppercase text-white/40 mb-2">WhatsApp</div>
            <div className="text-white font-medium text-sm sm:text-base">+91 86680 98302</div>
          </a>

          <a
            href="mailto:shiyamdev@gmail.com"
            className="group p-6 sm:p-8 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15 hover:border-accent-cyan/40 hover:bg-black/50 transition-all duration-500 text-center"
          >
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-accent-cyan/10 flex items-center justify-center mx-auto mb-4 sm:mb-5 group-hover:bg-accent-cyan/20 transition-all duration-500">
              <svg className="w-6 h-6 sm:w-7 sm:h-7 text-accent-cyan" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="text-xs tracking-wider uppercase text-white/40 mb-2">Email</div>
            <div className="text-white font-medium text-sm sm:text-base">shiyamdev@gmail.com</div>
          </a>
        </div>

        <div className="text-center">
          <a
            href="https://wa.me/918668098302"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-white text-ink font-medium text-sm hover:bg-accent-cyan transition-all duration-300 shadow-2xl"
          >
            Start Your Project on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
