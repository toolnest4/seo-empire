"use client";

import { Search } from "lucide-react";

const popular = [
  "BMI Calculator",
  "Mortgage Calculator",
  "GST Calculator",
  "Age Calculator",
  "Loan Calculator",
  "Fuel Cost Calculator",
];

export default function Hero() {
  return (
    <section className="border-b bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-7xl px-6 py-24">

        <div className="mx-auto max-w-4xl text-center">

          <h1 className="text-6xl font-extrabold tracking-tight text-slate-900 md:text-7xl">
            Free Online
            <br />
            <span className="text-blue-600">Calculators</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-xl leading-9 text-slate-600">
            Fast, accurate and free calculators for finance,
            health, home, taxes, construction and everyday life.
          </p>

          {/* Search */}

          <div className="mt-12 rounded-3xl border bg-white p-3 shadow-xl">

            <div className="flex items-center">

              <Search
                size={26}
                className="ml-5 text-slate-400"
              />

              <input
                placeholder="Search calculators..."
                className="h-16 flex-1 px-5 text-lg outline-none"
              />

              <button className="rounded-2xl bg-blue-600 px-10 py-5 text-lg font-semibold text-white transition hover:bg-blue-700">
                Search
              </button>

            </div>

          </div>

          {/* Popular */}

          <div className="mt-10">

            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
              Popular Searches
            </p>

            <div className="flex flex-wrap justify-center gap-3">

              {popular.map((item) => (

                <button
                  key={item}
                  className="rounded-full border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
                >
                  {item}
                </button>

              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}