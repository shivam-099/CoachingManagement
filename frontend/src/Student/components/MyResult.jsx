import React from 'react'

const RESULTS = [
  {
    id: 'res-1',
    exam: 'Monthly Mock Test #06',
    type: 'JEE Main Pattern',
    date: '22 Dec 2026',
    score: '246 / 300',
    percent: '82.0%',
    rank: 'Rank #4',
  },
  {
    id: 'res-2',
    exam: 'Physics Part Test — Mechanics II',
    type: 'Subject Test',
    date: '15 Dec 2026',
    score: '88 / 100',
    percent: '88.0%',
    rank: 'Rank #2',
  },
  {
    id: 'res-3',
    exam: 'Chemistry Unit Test — Organic I',
    type: 'Subject Test',
    date: '08 Dec 2026',
    score: '79 / 100',
    percent: '79.0%',
    rank: 'Rank #7',
  },
  {
    id: 'res-4',
    exam: 'Monthly Mock Test #05',
    type: 'JEE Main Pattern',
    date: '24 Nov 2026',
    score: '231 / 300',
    percent: '77.0%',
    rank: 'Rank #6',
  },
  {
    id: 'res-5',
    exam: 'Mathematics Unit Test — Calculus I',
    type: 'Subject Test',
    date: '12 Nov 2026',
    score: '84 / 100',
    percent: '84.0%',
    rank: 'Rank #3',
  },
];


const MyResult = () => {
  return (
    <div>
      <section className="bg-white border border-neutral-200 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 bg-neutral-50/70 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                <th className="py-3.5 pl-6 pr-3">Exam</th>
                <th className="py-3.5 px-3 hidden sm:table-cell">Date</th>
                <th className="py-3.5 px-3">Score</th>
                <th className="py-3.5 px-3 hidden md:table-cell">Percent</th>
                <th className="py-3.5 px-3">Rank</th>
                {/* <th className="py-3.5 pl-3 pr-6 text-right">Report</th> */}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {RESULTS.map((row) => (
                <tr key={row.id} className="hover:bg-neutral-50/60 transition-colors">
                  <td className="py-4 pl-6 pr-3">
                    <div className="text-sm font-semibold text-neutral-950">{row.exam}</div>
                    <div className="text-[11px] text-neutral-500">{row.type}</div>
                  </td>
                  <td className="py-4 px-3 text-xs text-neutral-500 whitespace-nowrap hidden sm:table-cell">
                    {row.date}
                  </td>
                  <td className="py-4 px-3 text-sm font-semibold text-neutral-950 whitespace-nowrap">
                    {row.score}
                  </td>
                  <td className="py-4 px-3 text-xs font-semibold text-orange-600 whitespace-nowrap hidden md:table-cell">
                    {row.percent}
                  </td>
                  <td className="py-4 px-3 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border bg-neutral-100 text-neutral-800 border-neutral-200">
                      {row.rank}
                    </span>
                  </td>
                  {/* <td className="py-4 pl-3 pr-6 text-right whitespace-nowrap">
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 text-xs font-medium text-neutral-950 hover:text-orange-600 cursor-pointer"
                    >
                      <LuDownload className="w-3.5 h-3.5" /> PDF
                    </button>
                  </td> */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

export default MyResult
