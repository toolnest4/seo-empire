"use client";

import { useState } from "react";

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(500000);
  const [downPayment, setDownPayment] = useState(100000);
  const [interestRate, setInterestRate] = useState(5);
  const [loanYears, setLoanYears] = useState(25);

  const loanAmount = homePrice - downPayment;

  const monthlyRate = interestRate / 100 / 12;

  const payments = loanYears * 12;

  const monthlyPayment =
    monthlyRate === 0
      ? loanAmount / payments
      : (loanAmount *
          monthlyRate *
          Math.pow(1 + monthlyRate, payments)) /
        (Math.pow(1 + monthlyRate, payments) - 1);

  return (
    <main className="min-h-screen bg-gray-50">

      <section className="mx-auto max-w-5xl px-6 py-20">

        <h1 className="text-5xl font-bold">
          Mortgage Calculator
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          Calculate your monthly mortgage payment instantly.
        </p>

        <div className="mt-12 rounded-3xl bg-white p-10 shadow-xl">

          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <label className="font-semibold">
                Home Price
              </label>

              <input
                type="number"
                value={homePrice}
                onChange={(e) =>
                  setHomePrice(Number(e.target.value))
                }
                className="mt-2 w-full rounded-xl border p-4"
              />
            </div>

            <div>
              <label className="font-semibold">
                Down Payment
              </label>

              <input
                type="number"
                value={downPayment}
                onChange={(e) =>
                  setDownPayment(Number(e.target.value))
                }
                className="mt-2 w-full rounded-xl border p-4"
              />
            </div>

            <div>
              <label className="font-semibold">
                Interest Rate (%)
              </label>

              <input
                type="number"
                step="0.01"
                value={interestRate}
                onChange={(e) =>
                  setInterestRate(Number(e.target.value))
                }
                className="mt-2 w-full rounded-xl border p-4"
              />
            </div>

            <div>
              <label className="font-semibold">
                Loan Term (Years)
              </label>

              <input
                type="number"
                value={loanYears}
                onChange={(e) =>
                  setLoanYears(Number(e.target.value))
                }
                className="mt-2 w-full rounded-xl border p-4"
              />
            </div>

          </div>

          <div className="mt-10 rounded-2xl bg-blue-50 p-8">

            <p className="text-gray-500">
              Loan Amount
            </p>

            <h2 className="mt-2 text-4xl font-bold">
              $
              {loanAmount.toLocaleString()}
            </h2>

            <p className="mt-8 text-gray-500">
              Monthly Payment
            </p>

            <h2 className="mt-2 text-5xl font-extrabold text-blue-600">
              $
              {monthlyPayment.toFixed(2)}
            </h2>

          </div>

        </div>

      </section>

    </main>
  );
}