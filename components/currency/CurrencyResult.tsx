type CurrencyResultProps = {
  amount: number;
  fromCurrency: string;
  toCurrency: string;
};

export default function CurrencyResult({
  amount,
  fromCurrency,
  toCurrency,
}: CurrencyResultProps) {
  const copyResult = async () => {
    await navigator.clipboard.writeText(
      `${amount.toFixed(2)} ${toCurrency}`
    );
    alert("Copied!");
  };

  return (
    <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-10 text-white shadow-2xl">

      <p className="text-lg opacity-80">
        Converted Amount
      </p>

      <h2 className="mt-4 text-6xl font-extrabold tracking-tight">
        {amount.toFixed(2)}
      </h2>

      <p className="mt-3 text-xl">
        {fromCurrency} → {toCurrency}
      </p>

      <button
        onClick={copyResult}
        className="mt-8 rounded-2xl bg-white px-6 py-3 font-semibold text-blue-700 transition hover:scale-105"
      >
        📋 Copy Result
      </button>

    </div>
  );
}