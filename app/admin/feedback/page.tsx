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
  q1: "Quais são as 3 coisas que o Renato faz melhor do que a maioria?",
  q2: "Se você pudesse mudar uma coisa no jeito dele trabalhar, o que seria?",
  q3: "Em que tipo de ambiente/empresa ele prospera de verdade?",
  q4: "Se você pudesse colocá-lo em qualquer cargo ou empresa, onde seria?",
  q5: "Algo mais que queira compartilhar?",
};

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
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
      .catch(() => setError("Erro ao carregar dados"))
      .finally(() => setLoading(false));
  }, [router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]" style={{ color: "#9A9488" }}>
        Carregando...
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
        Feedback 360
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <p className="text-xs mb-1" style={{ color: "#9A9488" }}>Total</p>
          <p className="text-2xl font-bold" style={{ color: "#F5F0E8" }}>{total}</p>
        </div>
        <div className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <p className="text-xs mb-1" style={{ color: "#9A9488" }}>Mais recente</p>
          <p className="text-sm font-medium" style={{ color: "#F5F0E8" }}>
            {latest ? formatDate(latest) : "—"}
          </p>
        </div>
        <div className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <p className="text-xs mb-1" style={{ color: "#9A9488" }}>Com pergunta 5</p>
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
            {activeResponses.length} de {total} respostas incluem esta resposta
          </p>
        )}
      </div>

      {/* Responses */}
      {total === 0 ? (
        <p className="text-sm" style={{ color: "#5C5A54" }}>Nenhuma resposta ainda.</p>
      ) : activeResponses.length === 0 ? (
        <p className="text-sm" style={{ color: "#5C5A54" }}>Nenhuma resposta para esta pergunta.</p>
      ) : (
        <div className="flex flex-col gap-3">
          {activeResponses.map((f, i) => {
            const text = activeTab === "q5" ? f.q5 : f[activeTab];
            return (
              <div key={f.id} className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs" style={{ color: "#9A9488" }}>Resposta #{total - i}</span>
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
