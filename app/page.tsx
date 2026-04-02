"use client";

import { useState } from "react";
import LandingHero from "../components/landing/LandingHero";
import Step1Intent from "../components/form/Step1Intent";

export default function Home() {
  const [step, setStep] = useState("landing");
  const [intent, setIntent] = useState<string | null>(null);
  const [zip, setZip] = useState("");

  return (
    <div className="bg-[#050B14] text-white min-h-screen">

      {/* LANDING */}
      {step === "landing" && (
        <LandingHero
          zip={zip}
          setZip={setZip}
          onStart={() => {
            if (zip.length === 5) {
              setStep("intent");
            }
          }}
        />
      )}

      {/* STEP 1 - INTENT */}
      {step === "intent" && (
        <Step1Intent
          onSelect={(value) => {
            setIntent(value);
            console.log("Selected:", value, "ZIP:", zip);
            setStep("next");
          }}
        />
      )}

      {/* TEMP NEXT STEP (just to satisfy build + confirm flow) */}
      {step === "next" && intent && (
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">
              Next Step Coming Soon
            </h2>
            <p className="text-gray-400">
              Intent: {intent} | ZIP: {zip}
            </p>
          </div>
        </div>
      )}

    </div>
  );
}