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
        setError(data.error || "Erro ao enviar avaliação");
        setLoading(false);
        return;
      }

      router.push("/obrigado");
    } catch {
      setError("Erro de conexão. Tente novamente.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen px-4 py-12" style={{ backgroundColor: "#0E0C08" }}>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <a href="/" className="text-sm" style={{ color: "#9A9488" }}>← Voltar</a>
          <h1 className="text-2xl font-bold mt-4 mb-1" style={{ color: "#F5F0E8" }}>
            Avaliação de currículo
          </h1>
          <p className="text-sm" style={{ color: "#9A9488" }}>
            Para cada item, arraste o slider para indicar o quanto você reconhece essa afirmação como verdadeira, com base na sua experiência com o Renato.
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
                        <span className="text-xs" style={{ color: "#5C5A54" }}>Não reconheço</span>
                        <span className="text-xs" style={{ color: "#5C5A54" }}>100% verdade</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="mb-8">
            <label className="block text-sm font-medium mb-2" style={{ color: "#F5F0E8" }}>
              Observação livre{" "}
              <span className="font-normal" style={{ color: "#5C5A54" }}>(opcional)</span>
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={4}
              placeholder="Algum comentário adicional sobre o currículo ou a avaliação..."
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
            {loading ? "Enviando..." : "Enviar avaliação"}
          </button>
        </form>
      </div>
    </main>
  );
}
