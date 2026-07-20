"use client";

import { useState } from "react";

export default function BMICalculatorPage() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");

  const bmi =
    height && weight
      ? (
          Number(weight) /
          Math.pow(Number(height) / 100, 2)
        ).toFixed(1)
      : "";

  return (
    <main className="max-w-xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">
        BMI Calculator
      </h1>

      <div className="space-y-4">

        <input
          type="number"
          placeholder="Height (cm)"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          className="w-full border rounded-lg p-3"
        />

        <input
          type="number"
          placeholder="Weight (kg)"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
          className="w-full border rounded-lg p-3"
        />

        <div className="bg-blue-50 rounded-lg p-6 text-center">
          <p className="text-gray-600">Your BMI</p>
          <h2 className="text-5xl font-bold mt-2">
            {bmi || "--"}
          </h2>
        </div>

      </div>
    </main>
  );
}