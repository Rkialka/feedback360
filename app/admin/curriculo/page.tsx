"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Evaluation = {
  id: string;
  created_at: string;
  c1: number; c2: number; c3: number; c4: number; c5: number; c6: number;
  r1: number; r2: number; r3: number; r4: number; r5: number;
  p1: number; p2: number; p3: number; p4: number;
  comment: string | null;
};

type ItemMeta = { key: string; label: string; description: string };

const sections: { title: string; items: ItemMeta[] }[] = [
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

const allItems = sections.flatMap((s) => s.items);

function scoreColor(score: number): string {
  if (score >= 75) return "#3B6D11";
  if (score >= 55) return "#185FA5";
  if (score >= 40) return "#BA7517";
  return "#A32D2D";
}

function scoreBg(score: number): string {
  if (score >= 75) return "rgba(59,109,17,0.15)";
  if (score >= 55) return "rgba(24,95,165,0.15)";
  if (score >= 40) return "rgba(186,117,23,0.15)";
  return "rgba(163,45,45,0.15)";
}

function avg(evals: Evaluation[], key: string): number {
  if (evals.length === 0) return 0;
  const sum = evals.reduce((acc, e) => acc + (e as unknown as Record<string, number>)[key], 0);
  return Math.round(sum / evals.length);
}

function overallAvg(evals: Evaluation[]): number {
  if (evals.length === 0) return 0;
  let total = 0;
  let count = 0;
  allItems.forEach((item) => {
    evals.forEach((e) => {
      total += (e as unknown as Record<string, number>)[item.key];
      count++;
    });
  });
  return Math.round(total / count);
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default function AdminCurriculoPage() {
  const router = useRouter();
  const [evals, setEvals] = useState<Evaluation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    fetch("/api/admin/curriculo")
      .then(async (res) => {
        if (res.status === 401) { router.push("/admin"); return; }
        const data = await res.json();
        if (data.error) { setError(data.error); return; }
        setEvals(data.data || []);
      })
      .catch(() => setError("Error loading data"))
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]" style={{ color: "#9A9488" }}>
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]" style={{ color: "#E84A1C" }}>
        {error}
      </div>
    );
  }

  const total = evals.length;
  const overall = overallAvg(evals);

  const itemAvgs = allItems.map((item) => ({ ...item, avg: avg(evals, item.key) }));
  const sorted = [...itemAvgs].sort((a, b) => a.avg - b.avg);
  const lowest = sorted[0];
  const highest = sorted[sorted.length - 1];

  const comments = evals.filter((e) => e.comment && e.comment.trim());

  return (
    <main className="px-4 py-8 max-w-3xl mx-auto" style={{ backgroundColor: "#0E0C08" }}>
      <h1 className="text-xl font-bold mb-6" style={{ color: "#F5F0E8" }}>
        Resume Evaluations
      </h1>

      {/* Stats cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-8">
        <div className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <p className="text-xs mb-1" style={{ color: "#9A9488" }}>Total</p>
          <p className="text-2xl font-bold" style={{ color: "#F5F0E8" }}>{total}</p>
        </div>
        <div className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <p className="text-xs mb-1" style={{ color: "#9A9488" }}>Overall avg</p>
          <p className="text-2xl font-bold" style={{ color: total > 0 ? scoreColor(overall) : "#5C5A54" }}>
            {total > 0 ? overall : "—"}
          </p>
        </div>
        <div className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <p className="text-xs mb-1" style={{ color: "#9A9488" }}>Lowest item</p>
          {total > 0 ? (
            <>
              <p className="text-xl font-bold" style={{ color: scoreColor(lowest.avg) }}>{lowest.avg}</p>
              <p className="text-xs mt-1 truncate" style={{ color: "#5C5A54" }}>{lowest.label}</p>
            </>
          ) : <p className="text-xl font-bold" style={{ color: "#5C5A54" }}>—</p>}
        </div>
        <div className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <p className="text-xs mb-1" style={{ color: "#9A9488" }}>Highest item</p>
          {total > 0 ? (
            <>
              <p className="text-xl font-bold" style={{ color: scoreColor(highest.avg) }}>{highest.avg}</p>
              <p className="text-xs mt-1 truncate" style={{ color: "#5C5A54" }}>{highest.label}</p>
            </>
          ) : <p className="text-xl font-bold" style={{ color: "#5C5A54" }}>—</p>}
        </div>
      </div>

      {/* Bar chart per section */}
      {sections.map((section) => (
        <div key={section.title} className="mb-8">
          <h2 className="text-sm font-semibold mb-3 pb-2 border-b" style={{ color: "#F5F0E8", borderColor: "#2E2C28" }}>
            {section.title}
          </h2>
          <div className="flex flex-col gap-3">
            {section.items.map((item) => {
              const score = avg(evals, item.key);
              const color = scoreColor(score);
              const bg = scoreBg(score);
              return (
                <div key={item.key} className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm font-medium" style={{ color: "#F5F0E8" }}>{item.label}</p>
                      <p className="text-xs" style={{ color: "#9A9488" }}>{item.description}</p>
                    </div>
                    <span
                      className="ml-4 text-base font-bold font-mono shrink-0 px-2 py-0.5 rounded-[6px]"
                      style={{ color, backgroundColor: bg }}
                    >
                      {total > 0 ? score : "—"}
                    </span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: "#2E2C28" }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: total > 0 ? `${score}%` : "0%",
                        backgroundColor: color,
                        transition: "width 0.4s ease",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Expandable individual responses */}
      <div className="mb-8">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-2 text-sm font-medium mb-4"
          style={{ color: "#E84A1C" }}
        >
          <span>{expanded ? "▼" : "▶"}</span>
          View all individual responses ({total})
        </button>

        {expanded && total > 0 && (
          <div className="flex flex-col gap-3">
            {evals.map((e, i) => (
              <div key={e.id} className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs" style={{ color: "#9A9488" }}>Response #{total - i}</span>
                  <span className="text-xs" style={{ color: "#5C5A54" }}>{formatDate(e.created_at)}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {allItems.map((item) => {
                    const val = (e as unknown as Record<string, number>)[item.key];
                    return (
                      <div key={item.key} className="text-center">
                        <p className="text-xs mb-0.5 truncate" style={{ color: "#5C5A54" }}>{item.key.toUpperCase()}</p>
                        <span
                          className="text-sm font-bold font-mono px-1.5 py-0.5 rounded"
                          style={{ color: scoreColor(val), backgroundColor: scoreBg(val) }}
                        >
                          {val}
                        </span>
                      </div>
                    );
                  })}
                </div>
                {e.comment && (
                  <p className="mt-3 text-xs leading-relaxed p-3 rounded-[8px]" style={{ backgroundColor: "#0E0C08", color: "#9A9488" }}>
                    {e.comment}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {expanded && total === 0 && (
          <p className="text-sm" style={{ color: "#5C5A54" }}>No responses yet.</p>
        )}
      </div>

      {/* Free text observations */}
      {comments.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold mb-3 pb-2 border-b" style={{ color: "#F5F0E8", borderColor: "#2E2C28" }}>
            Free comments ({comments.length})
          </h2>
          <div className="flex flex-col gap-3">
            {comments.map((e) => (
              <div key={e.id} className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
                <p className="text-xs mb-2" style={{ color: "#5C5A54" }}>{formatDate(e.created_at)}</p>
                <p className="text-sm leading-relaxed" style={{ color: "#9A9488" }}>{e.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}
