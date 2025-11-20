const rows = [
  {
    left: 'High, hidden shipping costs',
    right: 'Flat £4 per kg, fully transparent',
  },
  {
    left: 'Unclear pricing structures',
    right: 'Every charge broken down clearly upfront',
  },
  {
    left: 'Unexpected pickup fees',
    right: 'Free doorstep pickup in UK mainland',
  },
  {
    left: 'Extra charges for packing materials',
    right: 'Free boxes & packing materials',
  },
  {
    left: 'Weak packaging',
    right:
      'Heavy-duty cardboard boxes (47×32×33 cm – 231 kg, 54×54×54 cm – 335 kg)',
  },
  {
    left: 'Extra customs clearance charges',
    right: 'Customs duty included in pricing',
  },
  {
    left: 'Poor handling',
    right: 'Extra protective layers added at our warehouse',
  },
  {
    left: 'Surprise airline/airport handling charges (£5, £45, £100 etc.)',
    right: 'All handling included—no surprise fees at all',
  },
];

const Table = () => {
  return (
    <section className="w-full bg-white py-16 text-gray-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 rounded-3xl border border-gray-100 bg-gradient-to-b from-white to-sky-50 px-6 py-10 shadow-xl lg:px-12">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">
            Section 2
          </p>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Comparison Section
          </h2>
          <p className="mt-3 text-base text-gray-600">
            See exactly what traditional shippers add on vs. what you get with us.
          </p>
        </header>

        <div className="overflow-x-auto">
          <table className="min-w-full overflow-hidden rounded-2xl border border-gray-200 bg-white text-left shadow-lg">
            <thead>
              <tr className="bg-slate-900 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                <th className="px-6 py-4">What You Won’t Get with Us</th>
                <th className="px-6 py-4">The Benefits You’ll Get with Us</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm md:text-base">
              {rows.map((row, idx) => (
                <tr
                  key={row.left}
                  className={idx % 2 === 0 ? 'bg-red-50/70' : 'bg-emerald-50/80'}
                >
                  <td className="px-6 py-5 font-medium text-red-800">{row.left}</td>
                  <td className="px-6 py-5 font-semibold text-emerald-900">
                    {row.right}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Table;

