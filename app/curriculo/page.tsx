"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type SliderItem = {
  key: string;
  label: string;
  description: string;
};

const sections: { title: string; items: SliderItem[] }[] = [
  {
    title: "Stated Skills",
    items: [
      { key: "c1", label: "GTM from scratch", description: "Build a playbook and pipeline in a new market with no prior structure or support" },
      { key: "c2", label: "Complex enterprise sales", description: "Drive long cycles with multiple C-level decision-makers through to close" },
      { key: "c3", label: "Revenue Operations & Forecasting", description: "Structure forecasting, data, and revenue processes" },
      { key: "c4", label: "Team building & development", description: "Hire, train, and coach AEs and SDRs consistently" },
      { key: "c5", label: "Outbound pipeline generation", description: "Create demand from zero without relying on inbound or marketing" },
      { key: "c6", label: "AI applied to sales in practice", description: "Implement AI tools in the sales process — not just in the pitch" },
    ],
  },
  {
    title: "Achievements & Track Record",
    items: [
      { key: "r1", label: "First hire who builds the entire market", description: "Being the sole commercial hire and building the legal, financial, and sales operation from scratch" },
      { key: "r2", label: "Enterprise closings with major accounts", description: "Deals with Magalu, Amazon BR, Shopee, Riot Games, WeWork, P&G, DuPont" },
      { key: "r3", label: "Accelerated revenue growth in short windows", description: "Scaling numbers significantly in a matter of months" },
      { key: "r4", label: "Leading senior AE teams", description: "Managing quota-carrying reps in a high-pressure environment" },
      { key: "r5", label: "Reference in B2B sales with AI in Brazil", description: "Book, teaching, and positioning as a thought leader on the topic" },
    ],
  },
  {
    title: "Profile & Fit",
    items: [
      { key: "p1", label: "Thrives in 0→1 more than in scaling", description: "Better at building from scratch than optimizing an existing operation" },
      { key: "p2", label: "Better as IC or small team lead than VP of a large org", description: "Performs better as an executor than as a multi-layer manager" },
      { key: "p3", label: "Communicates well with C-level buyers", description: "Translates complexity into business language for CEOs, CFOs, and CTOs" },
      { key: "p4", label: "More strategic than operational", description: "Thinks more in systems and structure than in day-to-day tactical execution" },
    ],
  },
];

const defaultValues: Record<string, number> = {};
sections.forEach((s) => s.items.forEach((item) => { defaultValues[item.key] = 50; }));

export default function CurriculoPage() {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, number>>(defaultValues);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSlider = (key: string, val: number) => {
    setValues((prev) => ({ ...prev, [key]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload: Record<string, number | string> = { ...values };
      if (comment.trim()) payload.comment = comment.trim();

      const res = await fetch("/api/curriculo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Error submitting evaluation");
        setLoading(false);
        return;
      }

      router.push("/obrigado");
    } catch {
      setError("Connection error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen px-4 py-12" style={{ backgroundColor: "#0E0C08" }}>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <a href="/" className="text-sm" style={{ color: "#9A9488" }}>← Back</a>
          <h1 className="text-2xl font-bold mt-4 mb-1" style={{ color: "#F5F0E8" }}>
            Resume Evaluation
          </h1>
          <p className="text-sm" style={{ color: "#9A9488" }}>
            For each item, drag the slider to indicate how much you recognize this as true, based on your experience with Renato.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {sections.map((section) => (
            <div key={section.title} className="mb-10">
              <h2 className="text-base font-semibold mb-4 pb-2 border-b" style={{ color: "#F5F0E8", borderColor: "#2E2C28" }}>
                {section.title}
              </h2>
              <div className="flex flex-col gap-6">
                {section.items.map((item) => (
                  <div
                    key={item.key}
                    className="rounded-[12px] border p-5"
                    style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}
                  >
                    <div className="flex items-start justify-between mb-1 gap-4">
                      <div>
                        <p className="text-sm font-medium" style={{ color: "#F5F0E8" }}>{item.label}</p>
                        <p className="text-xs mt-0.5" style={{ color: "#9A9488" }}>{item.description}</p>
                      </div>
                      <span
                        className="text-lg font-mono font-bold shrink-0"
                        style={{ color: "#E84A1C", minWidth: "3ch", textAlign: "right" }}
                      >
                        {values[item.key]}
                      </span>
                    </div>
                    <div className="mt-3">
                      <input
                        type="range"
                        min={0}
                        max={100}
                        step={1}
                        value={values[item.key]}
                        onChange={(e) => handleSlider(item.key, Number(e.target.value))}
                        className="w-full"
                        style={{ accentColor: "#E84A1C", height: "44px", cursor: "pointer" }}
                      />
                      <div className="flex justify-between mt-1">
                        <span className="text-xs" style={{ color: "#5C5A54" }}>Don&apos;t recognize</span>
                        <span className="text-xs" style={{ color: "#5C5A54" }}>100% true</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="mb-8">
            <label className="block text-sm font-medium mb-2" style={{ color: "#F5F0E8" }}>
              Free comment{" "}
              <span className="font-normal" style={{ color: "#5C5A54" }}>(optional)</span>
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              placeholder="Any additional comments about the resume or this evaluation..."
              className="w-full rounded-[12px] border px-4 py-3 text-sm resize-none focus:outline-none focus:ring-1"
              style={{
                backgroundColor: "#1A1916",
                borderColor: "#2E2C28",
                color: "#F5F0E8",
              }}
            />
          </div>

          {error && (
            <p className="mb-4 text-sm" style={{ color: "#E84A1C" }}>{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-[12px] py-3 text-sm font-semibold transition-opacity disabled:opacity-60"
            style={{ backgroundColor: "#E84A1C", color: "#F5F0E8" }}
          >
            {loading ? "Submitting..." : "Submit evaluation"}
          </button>
        </form>
      </div>
    </main>
  );
}
