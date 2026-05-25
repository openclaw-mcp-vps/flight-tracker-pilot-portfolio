export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* NAV */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-[#21262d] max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-xl tracking-tight">✈ FlightFolio</span>
        <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-semibold px-4 py-2 rounded-lg text-sm hover:bg-[#79b8ff] transition-colors">Get Started</a>
      </nav>

      {/* HERO */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="inline-block bg-[#161b22] border border-[#21262d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">For Aviation Professionals</div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Your Flight History,<br />
          <span className="text-[#58a6ff]">Beautifully Visualized</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Upload your logbook or GPS tracks and instantly generate interactive flight maps, career stats, and a shareable portfolio page that impresses airlines and recruiters.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-4 rounded-xl text-lg hover:bg-[#79b8ff] transition-colors shadow-lg">Start Your Portfolio — $29/mo</a>
          <a href="#faq" className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-4 rounded-xl text-lg hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors">Learn More</a>
        </div>

        {/* FEATURE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 text-left">
          {[
            { icon: "🗺️", title: "Interactive Flight Maps", desc: "Animated route visualizations across your entire career, powered by GPS and logbook data." },
            { icon: "📊", title: "Career Stats Dashboard", desc: "Total hours, aircraft types, airports visited, and more — all in one professional dashboard." },
            { icon: "🔗", title: "Shareable Portfolio Link", desc: "One public URL to share with airlines, flight schools, or add to your resume." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#21262d] rounded-xl p-6 hover:border-[#58a6ff] transition-colors">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-white font-bold mb-2">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className="max-w-5xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-extrabold text-white mb-4">Simple, Transparent Pricing</h2>
        <p className="text-[#8b949e] mb-12">Everything you need to stand out in your aviation career.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 shadow-2xl">
          <div className="text-[#58a6ff] font-bold text-sm uppercase tracking-widest mb-2">Pro Pilot</div>
          <div className="text-5xl font-extrabold text-white mb-1">$29<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Cancel anytime. No hidden fees.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited flight log uploads",
              "Interactive GPS route maps",
              "Public shareable portfolio page",
              "Career stats & analytics",
              "PDF export for resumes",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a href={checkoutUrl} className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-xl text-center hover:bg-[#79b8ff] transition-colors">Get Started Now</a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-extrabold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            { q: "What logbook formats are supported?", a: "FlightFolio supports CSV exports from ForeFlight, Logbook Pro, MyFlightbook, and standard ICAO logbook formats. GPS tracks in GPX and KML are also supported." },
            { q: "Is my flight data private?", a: "Yes. Your raw data is encrypted and private by default. You choose exactly what appears on your public portfolio page — you're always in control." },
            { q: "Can I cancel my subscription anytime?", a: "Absolutely. Cancel with one click from your account dashboard. You'll retain access until the end of your billing period with no questions asked." }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
              <h3 className="text-white font-bold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} FlightFolio. Built for pilots, by aviation enthusiasts.</p>
      </footer>
    </main>
  );
}
