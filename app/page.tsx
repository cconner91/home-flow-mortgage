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

      {step === "intent" && (
        <Step1Intent
          onSelect={(value) => {
            setIntent(value);
            console.log("Selected:", value, "ZIP:", zip);
          }}
        />
      )}

    </div>
  );
}