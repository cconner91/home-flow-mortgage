"use client";

type Props = {
  onSelect: (value: string) => void;
};

export default function Step1Intent({ onSelect }: Props) {
  const options = [
    { label: "Purchase a Home", value: "purchase" },
    { label: "Refinance My Mortgage", value: "refi" },
    { label: "Access Cash From My Home", value: "heloc" },
  ];

  return (
    <div className="min-h-screen bg-[#050B14] text-white flex flex-col items-center justify-center px-6">

      <h2 className="text-3xl font-bold mb-10">
        What are you looking to do?
      </h2>

      <div className="grid gap-6 w-full max-w-md">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onSelect(opt.value)}
            className="p-6 rounded-xl bg-white/5 border border-white/10 text-left hover:border-[#2EC4B6] hover:shadow-[0_0_20px_#2EC4B6] transition"
          >
            {opt.label}
          </button>
        ))}
      </div>

    </div>
  );
}