"use client";

type Props = {
  onStart: () => void;
  zip: string;
  setZip: (val: string) => void;
};

export default function LandingHero({ onStart, zip, setZip }: Props) {
  return (
    <section className="relative flex flex-col items-center justify-center px-6 py-28 text-center overflow-hidden">

      {/* Glow Background */}
      <div className="absolute w-[700px] h-[700px] bg-[#2EC4B6] opacity-20 blur-3xl rounded-full top-[-150px]" />

      {/* Header */}
      <div className="absolute top-6 left-6 text-3xl font-bold tracking-tight text-white">
        <span>HomeFlow</span>{" "}
        <span className="text-[#2EC4B6]">Connect</span>
      </div>

      {/* Headline */}
      <h1 className="text-4xl md:text-5xl font-bold max-w-2xl leading-tight mb-6">
        Find Your Home Buying Options in Minutes
      </h1>

      {/* Subheadline */}
      <p className="text-gray-400 max-w-xl mb-12 text-lg">
        Answer a few quick questions to get matched with mortgage lenders and real estate agents in your area.
      </p>

      {/* ZIP Card */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 w-full max-w-md shadow-2xl">

        <label className="block text-left text-sm text-gray-400 mb-2">
          Enter Your ZIP Code
        </label>

        <input
          type="text"
          value={zip}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, "").slice(0, 5);
            setZip(value);
          }}
          placeholder="e.g. 27601"
          className="w-full px-4 py-3 rounded-lg bg-[#0B1F3A] border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#2EC4B6] mb-4"
        />

        <button
          onClick={onStart}
          disabled={zip.length !== 5}
          className={`w-full font-semibold py-3 rounded-lg transition ${
            zip.length === 5
              ? "bg-[#2EC4B6] hover:bg-[#28b0a4] text-[#050B14] shadow-lg hover:shadow-[0_0_20px_#2EC4B6]"
              : "bg-gray-600 text-gray-300 cursor-not-allowed"
          }`}
        >
          See My Options
        </button>

        <p className="text-xs text-gray-500 mt-4">
          Takes 2 minutes • No impact to your credit score
        </p>
      </div>

    </section>
  );
}