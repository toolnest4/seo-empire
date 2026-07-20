export default function WhyToolNest() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      <div className="text-center mb-14">

        <h2 className="text-4xl font-bold text-gray-900">
          Why ToolNest?
        </h2>

        <p className="mt-4 text-lg text-gray-600">
          Fast, reliable and beautifully designed calculators for everyday life.
        </p>

      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

        {[
          {
            icon: "⚡",
            title: "Lightning Fast",
            desc: "Instant calculations with zero waiting.",
          },
          {
            icon: "✓",
            title: "Accurate Results",
            desc: "Reliable formulas you can trust.",
          },
          {
            icon: "📱",
            title: "Mobile Friendly",
            desc: "Works perfectly on phones, tablets and desktop.",
          },
          {
            icon: "🆓",
            title: "100% Free",
            desc: "Unlimited access. No signup required.",
          },

        ].map((item) => (

          <div
            key={item.title}
            className="rounded-3xl border border-gray-200 bg-white p-8 transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >

            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-4xl">
              {item.icon}
            </div>

            <h3 className="mb-3 text-2xl font-bold text-gray-900">
              {item.title}
            </h3>

            <p className="leading-7 text-gray-600">
              {item.desc}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}