import React from "react";

const Wchus: React.FC = () => {
  return (
    <div className="w-full bg-white py-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 px-6">

        {/* ================= LEFT SECTION ================= */}
        <div>
          <h1 className="text-5xl font-bold text-green-600 leading-tight">
            Reliable Door-to-Door <br /> Service by Air
          </h1>

          <p className="text-gray-700 mt-8 text-lg leading-relaxed max-w-xl">
            From pick-up at your doorstep in the UK to delivery at the
            recipient’s address in India, we take care of everything
            for you, ensuring a hassle-free experience.
          </p>
        </div>

        {/* ================= RIGHT SECTION ================= */}
        <div className="space-y-16">

          {/* Feature 1 */}
          <div className="flex items-start gap-6">
            <img
              src="/src/assets/icon1.png"
              alt="icon"
              className="w-20 h-20 object-contain"
            />

            <div>
              <h3 className="text-xl font-semibold text-green-700">
                Affordable and Transparent Pricing
              </h3>

              <p className="text-gray-700 mt-2 text-[17px] leading-relaxed max-w-md">
                Our £4 per kg rate is the lowest in the UK, with no hidden
                charges. What you see is what you pay, ensuring that you get
                the best value for your cargo.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex items-start gap-6">
            <img
              src="/src/assets/icon2.png"
              alt="icon"
              className="w-20 h-20 object-contain"
            />

            <div>
              <h3 className="text-xl font-semibold text-green-700">
                Customs Duty and Handling Included
              </h3>

              <p className="text-gray-700 mt-2 text-[17px] leading-relaxed max-w-md">
                Our service includes customs duties and handling at no extra
                cost, ensuring there are no surprises along the way.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex items-start gap-6">
            <img
              src="/src/assets/icon3.png"
              alt="icon"
              className="w-20 h-20 object-contain"
            />

            <div>
              <h3 className="text-xl font-semibold text-green-700">
                Free Boxes and Packing Materials
              </h3>

              <p className="text-gray-700 mt-2 text-[17px] leading-relaxed max-w-md">
                At our UK warehouse, we provide free boxes and packing materials
                to secure your items, giving you peace of mind throughout the
                shipping process.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= WHY CHOOSE US ================= */}
      <div className="mt-24 text-center">
        <h2 className="text-4xl font-bold text-green-700">Why Choose Us</h2>

        <p className="text-gray-700 mt-6 max-w-3xl mx-auto text-lg leading-relaxed">
          We believe in offering the <strong>cheapest cargo shipping from the UK to India by air</strong>,
          with no hidden charges. Our transparent pricing ensures you get the best rate,
          £4 per kg, with reliable, door-to-door service. We put your needs first,
          ensuring a smooth and hassle-free shipping experience every time.
        </p>
      </div>
    </div>
  );
};

export default Wchus;
