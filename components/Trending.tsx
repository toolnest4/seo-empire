import Link from "next/link";

const calculators = [
  {
    title: "Currency Converter",
    href: "/currency-converter",
  },
  {
    title: "Mortgage Calculator",
    href: "/mortgage-calculator",
  },
  {
    title: "BMI Calculator",
    href: "/bmi-calculator",
  },
  {
    title: "GST Calculator",
    href: "/gst-calculator",
  },
  {
    title: "Loan Calculator",
    href: "/loan-calculator",
  },
  {
    title: "Fuel Cost Calculator",
    href: "/fuel-calculator",
  },
];

export default function Trending() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl font-bold">
          Trending Calculators
        </h2>

        <Link
          href="/calculators"
          className="font-semibold text-blue-600"
        >
          View all →
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-3">

        {calculators.map((item) => (

          <Link
            key={item.title}
            href={item.href}
            className="rounded-3xl border bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <h3 className="text-xl font-bold">
              {item.title}
            </h3>

            <p className="mt-3 text-gray-500">
              Fast, accurate and free calculator.
            </p>

            <span className="mt-6 inline-block font-semibold text-blue-600">
              Open →
            </span>

          </Link>

        ))}

      </div>
    </section>
  );
}