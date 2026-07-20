"use client";

import { useEffect, useState } from "react";
import CurrencyResult from "./CurrencyResult";

const rates: Record<string, Record<string, number>> = {
  USD: {
    USD: 1,
    CAD: 1.3642,
    KRW: 1385,
    EUR: 0.85,
    GBP: 0.74,
    JPY: 148,
  },
  CAD: {
    USD: 0.733,
    CAD: 1,
    KRW: 1015,
    EUR: 0.62,
    GBP: 0.54,
    JPY: 108,
  },
  KRW: {
    USD: 0.00072,
    CAD: 0.00098,
    KRW: 1,
    EUR: 0.00061,
    GBP: 0.00053,
    JPY: 0.107,
  },
  EUR: {
    USD: 1.17,
    CAD: 1.60,
    KRW: 1625,
    EUR: 1,
    GBP: 0.87,
    JPY: 173,
  },
  GBP: {
    USD: 1.35,
    CAD: 1.84,
    KRW: 1865,
    EUR: 1.15,
    GBP: 1,
    JPY: 198,
  },
  JPY: {
    USD: 0.0068,
    CAD: 0.0092,
    KRW: 9.35,
    EUR: 0.0058,
    GBP: 0.005,
    JPY: 1,
  },
};

export default function CurrencyConverter() {
  const [amount, setAmount] = useState(100);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("CAD");

  const rate = rates[fromCurrency][toCurrency];
  const result = amount * rate;

  const swapCurrencies = () => {
    const from = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(from);
  };

  const quickSelect = (from: string, to: string) => {
    setFromCurrency(from);
    setToCurrency(to);
  };

  return (
    <div className="mt-12 rounded-[32px] bg-white p-10 shadow-2xl">

      <div className="grid gap-6 md:grid-cols-2">

        <div>
          <label className="mb-3 block font-bold">
            From Currency
          </label>

          <select
            value={fromCurrency}
            onChange={(e) => setFromCurrency(e.target.value)}
            className="w-full rounded-2xl border p-5 text-xl"
          >
            {Object.keys(rates).map((currency) => (
              <option key={currency}>
                {currency}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-3 block font-bold">
            To Currency
          </label>

          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="w-full rounded-2xl border p-5 text-xl"
          >
            {Object.keys(rates).map((currency) => (
              <option key={currency}>
                {currency}
              </option>
            ))}
          </select>
        </div>

      </div>

      <div className="mt-6 flex justify-center">
        <button
          onClick={swapCurrencies}
          className="rounded-full bg-blue-600 px-6 py-3 text-white font-bold transition hover:scale-105"
        >
          ⇄ Swap
        </button>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">

        <div>
          <label className="mb-3 block font-bold">
            Amount
          </label>

          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-full rounded-2xl border p-5 text-3xl font-bold"
          />
        </div>

        <div>
          <label className="mb-3 block font-bold">
            Exchange Rate
          </label>

          <input
            readOnly
            value={rate}
            className="w-full rounded-2xl border bg-gray-100 p-5 text-3xl font-bold"
          />
        </div>

      </div>

      <div className="mt-10">
        <CurrencyResult
          amount={result}
          fromCurrency={fromCurrency}
          toCurrency={toCurrency}
        />
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">

        <button
          onClick={() => quickSelect("USD", "CAD")}
          className="rounded-2xl border p-6 text-left hover:bg-blue-50"
        >
          🇺🇸 USD → CAD
        </button>

        <button
          onClick={() => quickSelect("CAD", "USD")}
          className="rounded-2xl border p-6 text-left hover:bg-blue-50"
        >
          🇨🇦 CAD → USD
        </button>

        <button
          onClick={() => quickSelect("KRW", "CAD")}
          className="rounded-2xl border p-6 text-left hover:bg-blue-50"
        >
          🇰🇷 KRW → CAD
        </button>

      </div>

    </div>
  );
}