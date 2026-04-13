"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Feedback = {
  id: string;
  created_at: string;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string | null;
};

const questionLabels: Record<string, string> = {
  q1: "What are the 3 things Renato does better than most people?",
  q2: "If you could change one thing about how he works, what would it be?",
  q3: "What type of environment or company does he truly thrive in?",
  q4: "If you could place him in any role or company, where would it be?",
  q5: "Anything else you want to share?",
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export default function AdminFeedbackPage() {
  const router = useRouter();
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"q1" | "q2" | "q3" | "q4" | "q5">("q1");

  useEffect(() => {
    fetch("/api/admin/feedback")
      .then(async (res) => {
        if (res.status === 401) { router.push("/admin"); return; }
        const data = await res.json();
        if (data.error) { setError(data.error); return; }
        setFeedbacks(data.data || []);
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

  const total = feedbacks.length;
  const latest = feedbacks.length > 0 ? feedbacks[0].created_at : null;
  const withQ5 = feedbacks.filter((f) => f.q5 && f.q5.trim()).length;

  const tabs = ["q1", "q2", "q3", "q4", "q5"] as const;

  const activeResponses = feedbacks.filter((f) => {
    if (activeTab === "q5") return f.q5 && f.q5.trim();
    return true;
  });

  return (
    <main className="px-4 py-8 max-w-3xl mx-auto" style={{ backgroundColor: "#0E0C08" }}>
      <h1 className="text-xl font-bold mb-6" style={{ color: "#F5F0E8" }}>
        360 Feedback
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <p className="text-xs mb-1" style={{ color: "#9A9488" }}>Total</p>
          <p className="text-2xl font-bold" style={{ color: "#F5F0E8" }}>{total}</p>
        </div>
        <div className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <p className="text-xs mb-1" style={{ color: "#9A9488" }}>Latest</p>
          <p className="text-sm font-medium" style={{ color: "#F5F0E8" }}>
            {latest ? formatDate(latest) : "—"}
          </p>
        </div>
        <div className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <p className="text-xs mb-1" style={{ color: "#9A9488" }}>With Q5</p>
          <p className="text-2xl font-bold" style={{ color: "#F5F0E8" }}>{withQ5}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className="px-3 py-1.5 rounded-[8px] text-sm font-medium transition-colors"
            style={{
              backgroundColor: activeTab === tab ? "#E84A1C" : "#1A1916",
              color: activeTab === tab ? "#F5F0E8" : "#9A9488",
              border: "1px solid",
              borderColor: activeTab === tab ? "#E84A1C" : "#2E2C28",
            }}
          >
            {tab.toUpperCase()}
            {tab === "q5" && ` (${withQ5})`}
          </button>
        ))}
      </div>

      {/* Question label */}
      <div className="mb-4 p-4 rounded-[12px] border" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
        <p className="text-sm" style={{ color: "#F5F0E8" }}>{questionLabels[activeTab]}</p>
        {activeTab === "q5" && (
          <p className="text-xs mt-1" style={{ color: "#5C5A54" }}>
            {activeResponses.length} of {total} responses include this answer
          </p>
        )}
      </div>

      {/* Responses */}
      {total === 0 ? (
        <p className="text-sm" style={{ color: "#5C5A54" }}>No responses yet.</p>
      ) : activeResponses.length === 0 ? (
        <p className="text-sm" style={{ color: "#5C5A54" }}>No responses for this question.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {activeResponses.map((f, i) => {
            const text = activeTab === "q5" ? f.q5 : f[activeTab];
            return (
              <div key={f.id} className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs" style={{ color: "#9A9488" }}>Response #{total - i}</span>
                  <span className="text-xs" style={{ color: "#5C5A54" }}>{formatDate(f.created_at)}</span>
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: "#F5F0E8" }}>
                  {text}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
