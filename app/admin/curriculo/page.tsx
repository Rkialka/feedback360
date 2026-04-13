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
    title: "Competências declaradas",
    items: [
      { key: "c1", label: "GTM do zero", description: "Estruturar playbook e pipeline em mercado novo sem apoio de estrutura prévia" },
      { key: "c2", label: "Vendas enterprise complexas", description: "Conduzir ciclos longos com múltiplos decisores C-level até o fechamento" },
      { key: "c3", label: "Revenue Operations & Forecasting", description: "Estruturar forecasting, dados e processos de receita" },
      { key: "c4", label: "Gestão e desenvolvimento de time", description: "Contratar, treinar e coachear AEs e SDRs com consistência" },
      { key: "c5", label: "Geração de pipeline outbound", description: "Criar demanda do zero sem depender de inbound ou marketing" },
      { key: "c6", label: "IA aplicada a vendas na prática", description: "Implementar ferramentas de IA no processo comercial, não só no discurso" },
    ],
  },
  {
    title: "Realizações e histórico",
    items: [
      { key: "r1", label: "Primeiro hire que abre mercado inteiro", description: "Ser o único comercial e construir a operação legal, financeira e comercial do zero" },
      { key: "r2", label: "Fechamentos com contas enterprise de grande porte", description: "Deals com Magalu, Amazon BR, Shopee, Riot Games, WeWork, P&G, DuPont" },
      { key: "r3", label: "Crescimento acelerado de receita em janelas curtas", description: "Escalar número significativamente em poucos meses" },
      { key: "r4", label: "Liderança de times de AEs sênior", description: "Gerir vendedores com cotas individuais em ambiente de alta pressão" },
      { key: "r5", label: "Referência em vendas B2B com IA no Brasil", description: "Livro, ensino e posicionamento como thought leader no tema" },
    ],
  },
  {
    title: "Perfil e fit",
    items: [
      { key: "p1", label: "Opera melhor em construção (0→1) do que em escala", description: "Prospera criando do zero mais do que otimizando operação que já existe" },
      { key: "p2", label: "Mais IC ou liderança de time pequeno do que VP de grande estrutura", description: "Performa melhor como executor do que gestor de muitas camadas" },
      { key: "p3", label: "Comunica bem com compradores C-level", description: "Traduz complexidade para linguagem de negócio para CEOs, CFOs e CTOs" },
      { key: "p4", label: "Mais estratégico do que operacional", description: "Pensa mais em sistema e estrutura do que em execução tática do dia a dia" },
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
  return d.toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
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
        Avaliações de currículo
      </h1>

      {/* Stats cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-8">
        <div className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <p className="text-xs mb-1" style={{ color: "#9A9488" }}>Total</p>
          <p className="text-2xl font-bold" style={{ color: "#F5F0E8" }}>{total}</p>
        </div>
        <div className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <p className="text-xs mb-1" style={{ color: "#9A9488" }}>Média geral</p>
          <p className="text-2xl font-bold" style={{ color: total > 0 ? scoreColor(overall) : "#5C5A54" }}>
            {total > 0 ? overall : "—"}
          </p>
        </div>
        <div className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <p className="text-xs mb-1" style={{ color: "#9A9488" }}>Item mais baixo</p>
          {total > 0 ? (
            <>
              <p className="text-xl font-bold" style={{ color: scoreColor(lowest.avg) }}>{lowest.avg}</p>
              <p className="text-xs mt-1 truncate" style={{ color: "#5C5A54" }}>{lowest.label}</p>
            </>
          ) : <p className="text-xl font-bold" style={{ color: "#5C5A54" }}>—</p>}
        </div>
        <div className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <p className="text-xs mb-1" style={{ color: "#9A9488" }}>Item mais alto</p>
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
          Ver todas as respostas individuais ({total})
        </button>

        {expanded && total > 0 && (
          <div className="flex flex-col gap-3">
            {evals.map((e, i) => (
              <div key={e.id} className="rounded-[12px] border p-4" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs" style={{ color: "#9A9488" }}>Resposta #{total - i}</span>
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
          <p className="text-sm" style={{ color: "#5C5A54" }}>Nenhuma resposta ainda.</p>
        )}
      </div>

      {/* Free text observations */}
      {comments.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold mb-3 pb-2 border-b" style={{ color: "#F5F0E8", borderColor: "#2E2C28" }}>
            Observações livres ({comments.length})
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
