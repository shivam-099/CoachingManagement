import { useState } from 'react';

const TopperAvatar = ({ image, name, initials }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-14 h-14 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-900 font-display font-bold text-sm flex items-center justify-center shrink-0">
        {initials}
      </div>
    );
  }

  return (
    <img
      src={image}
      alt={name}
      onError={() => setFailed(true)}
      className="w-14 h-14 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 border border-neutral-200 shrink-0"
    />
  );
};

const RESULT_HIGHLIGHTS = [
  { value: '140+', label: 'JEE Main & Adv. Selections' },
  { value: '95+', label: 'NEET (UG) Qualifiers' },
  { value: '80+', label: 'Scored 95%+ in Boards' },
];

const ResultsToppers = ({ toppers }) => {
  return (
    <section id="results" className="bg-white border-t border-neutral-200/70 py-20 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
              <div className="max-w-xl space-y-3">
                <div className="text-xs font-semibold uppercase tracking-widest text-orange-600">
                  Results
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                  Consistent outcomes, year after year.
                </h2>
              </div>

              <div className="flex flex-wrap gap-8 lg:gap-10">
                {RESULT_HIGHLIGHTS.map((item) => (
                  <div key={item.label}>
                    <div className="font-display text-2xl font-bold text-neutral-950">
                      {item.value}
                    </div>
                    <div className="text-xs text-neutral-500 mt-0.5">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {toppers.map((topper) => (
                <div
                  key={topper.name}
                  className="group bg-white border border-neutral-200/90 hover:border-neutral-400 rounded-2xl p-6 transition-colors duration-200 flex flex-col justify-between"
                >
                  <div className="flex items-center gap-3.5 mb-6">
                    <TopperAvatar
                      image={topper.image}
                      name={topper.name}
                      initials={topper.initials}
                    />
                    <div>
                      <h3 className="font-semibold text-sm text-neutral-950">{topper.name}</h3>
                      <p className="text-xs text-neutral-500">
                        {topper.exam} · {topper.year}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-100">
                    <div className="font-display text-2xl font-bold text-neutral-950">
                      {topper.score}
                    </div>
                    <div className="text-xs text-orange-600 font-medium mt-1">{topper.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
  )
}

export default ResultsToppers