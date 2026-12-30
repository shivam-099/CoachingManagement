const STATS = [
  { number: '12+', label: 'Years of Excellence' },
  { number: '5,000+', label: 'Students Mentored' },
  { number: '96%', label: 'Board & Exam Success' },
  { number: '25+', label: 'Senior Educators' },
];

const Stats = () => {
  return (
    <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="border-y border-neutral-200 py-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {STATS.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                    {stat.number}
                  </div>
                  <div className="text-xs sm:text-sm text-neutral-500 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
  )
}

export default Stats