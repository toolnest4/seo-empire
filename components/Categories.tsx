export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">

      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl font-bold text-gray-900">
          Browse Categories
        </h2>

        <a
          href="#"
          className="text-blue-600 font-semibold hover:underline"
        >
          View all →
        </a>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

        {[
          { icon: "💰", name: "Finance" },
          { icon: "❤️", name: "Health" },
          { icon: "🏠", name: "Home" },
          { icon: "🚗", name: "Auto" },
          { icon: "📊", name: "Business" },
          { icon: "📐", name: "Construction" },
          { icon: "🔄", name: "Converters" },
          { icon: "🤖", name: "AI Tools" },
        ].map((item) => (

          <div
            key={item.name}
            className="rounded-3xl border border-gray-200 bg-white p-8 text-center transition hover:-translate-y-1 hover:shadow-xl cursor-pointer"
          >

            <div className="text-5xl mb-5">
              {item.icon}
            </div>

            <h3 className="text-xl font-bold">
              {item.name}
            </h3>

          </div>

        ))}

      </div>

    </section>
  );
}