const WhyUs = ({ features }) => {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-16 space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                Why Choose Us
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                Built around discipline, clarity, and care.
              </h2>
              <p className="text-neutral-600 text-base leading-relaxed">
                Every detail of our academic system is kept purposefully focused so students learn
                better with less noise.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-200/80 text-neutral-900 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-base font-semibold text-neutral-950">{feature.title}</h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
  )
}

export default WhyUs