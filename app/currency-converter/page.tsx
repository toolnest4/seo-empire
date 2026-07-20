import CurrencyConverter from "@/components/currency/CurrencyConverter";
console.log("CurrencyConverter Render");

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-5xl font-bold text-red-600">
        TEST PAGE
      </h1>

      <CurrencyConverter />
    </div>
  );
}