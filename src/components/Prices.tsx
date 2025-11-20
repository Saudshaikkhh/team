const Prices = () => {
  return (
    <section className="w-full bg-white py-16 text-gray-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 rounded-3xl border border-gray-100 bg-gradient-to-b from-white to-blue-50 px-6 py-10 shadow-xl lg:px-12">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
            Section 3
          </p>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Quick Price Guide
          </h2>
          <p className="mt-3 text-base text-gray-600">
            Clean, transparent pricing designed for predictable budgeting.
          </p>
        </header>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white text-left">
            <thead className="bg-gray-50 text-sm uppercase tracking-wide text-gray-600">
              <tr>
                <th className="px-6 py-4 font-semibold">Weight in Kg</th>
                <th className="px-6 py-4 font-semibold">Air Cargo Rates</th>
                <th className="px-6 py-4 font-semibold">Customs Duty</th>
                <th className="px-6 py-4 font-semibold">Pickup &amp; Handling in UK</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm text-gray-800">
              <tr className="bg-white">
                <td className="px-6 py-4 font-medium text-gray-900">0–10 kg</td>
                <td className="px-6 py-4">£40 flat</td>
                <td className="px-6 py-4">Included</td>
                <td className="px-6 py-4">Included</td>
              </tr>
              <tr className="bg-gray-50/70">
                <td className="px-6 py-4 font-medium text-gray-900">21–50 kg</td>
                <td className="px-6 py-4">£4 per kg</td>
                <td className="px-6 py-4">Included</td>
                <td className="px-6 py-4">Included</td>
              </tr>
              <tr className="bg-white">
                <td className="px-6 py-4 font-medium text-gray-900">51–100 kg</td>
                <td className="px-6 py-4">£4 per kg</td>
                <td className="px-6 py-4">Included</td>
                <td className="px-6 py-4">Included</td>
              </tr>
              <tr className="bg-gray-50/70">
                <td className="px-6 py-4 font-medium text-gray-900">100+ kg</td>
                <td className="px-6 py-4">£4 per kg</td>
                <td className="px-6 py-4">Included</td>
                <td className="px-6 py-4">Included</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-center text-sm text-gray-600">
          Transit time: 14 working days for major cities, up to 21 working days
          for remote areas.
        </p>
      </div>
    </section>
  );
};

export default Prices;

