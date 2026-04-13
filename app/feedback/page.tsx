"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Question = {
  key: string;
  label: string;
  hint: string;
  required: boolean;
};

const questions: Question[] = [
  {
    key: "q1",
    label: "Quais são as 3 coisas que o Renato faz melhor do que a maioria?",
    hint: "Seja específico — exemplos concretos valem mais que elogios genéricos",
    required: true,
  },
  {
    key: "q2",
    label: "Se você pudesse mudar uma coisa no jeito dele trabalhar, o que seria?",
    hint: "Feedback honesto é o mais valioso. Não precisa suavizar.",
    required: true,
  },
  {
    key: "q3",
    label: "Em que tipo de ambiente/empresa ele prospera de verdade?",
    hint: "Pense em cultura, estágio da empresa, tamanho do time, ritmo",
    required: true,
  },
  {
    key: "q4",
    label: "Se você pudesse colocá-lo em qualquer cargo ou empresa, onde seria?",
    hint: "Sem limitações — pode ser um tipo de empresa, cargo específico ou contexto",
    required: true,
  },
  {
    key: "q5",
    label: "Algo mais que queira compartilhar?",
    hint: "Opcional",
    required: false,
  },
];

export default function FeedbackPage() {
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>({
    q1: "", q2: "", q3: "", q4: "", q5: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (key: string, val: string) => {
    setValues((prev) => ({ ...prev, [key]: val }));
    if (errors[key]) {
      setErrors((prev) => { const next = { ...prev }; delete next[key]; return next; });
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    questions.filter((q) => q.required).forEach((q) => {
      if (!values[q.key].trim()) {
        newErrors[q.key] = "Este campo é obrigatório";
      }
    });
    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setSubmitError("");

    try {
      const payload: Record<string, string | undefined> = {
        q1: values.q1.trim(),
        q2: values.q2.trim(),
        q3: values.q3.trim(),
        q4: values.q4.trim(),
      };
      if (values.q5.trim()) payload.q5 = values.q5.trim();

      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        setSubmitError(data.error || "Erro ao enviar feedback");
        setLoading(false);
        return;
      }

      router.push("/obrigado");
    } catch {
      setSubmitError("Erro de conexão. Tente novamente.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen px-4 py-12" style={{ backgroundColor: "#0E0C08" }}>
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <a href="/" className="text-sm" style={{ color: "#9A9488" }}>← Voltar</a>
          <h1 className="text-2xl font-bold mt-4 mb-1" style={{ color: "#F5F0E8" }}>
            Feedback 360
          </h1>
          <p className="text-sm" style={{ color: "#9A9488" }}>
            Suas respostas são anônimas. Seja honesto — esse tipo de feedback é raro e valioso.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-6">
            {questions.map((q, index) => (
              <div
                key={q.key}
                className="rounded-[12px] border p-5"
                style={{ backgroundColor: "#1A1916", borderColor: errors[q.key] ? "#E84A1C" : "#2E2C28" }}
              >
                <label className="block mb-1">
                  <span className="text-sm font-medium" style={{ color: "#F5F0E8" }}>
                    {index + 1}. {q.label}
                    {!q.required && (
                      <span className="font-normal ml-1" style={{ color: "#5C5A54" }}>(opcional)</span>
                    )}
                  </span>
                </label>
                <p className="text-xs mb-3" style={{ color: "#9A9488" }}>{q.hint}</p>
                <textarea
                  value={values[q.key]}
                  onChange={(e) => handleChange(q.key, e.target.value)}
                  rows={4}
                  placeholder="Sua resposta..."
                  className="w-full rounded-[8px] border px-3 py-2 text-sm resize-none focus:outline-none focus:ring-1"
                  style={{
                    backgroundColor: "#0E0C08",
                    borderColor: errors[q.key] ? "#E84A1C" : "#2E2C28",
                    color: "#F5F0E8",
                  }}
                />
                {errors[q.key] && (
                  <p className="mt-1 text-xs" style={{ color: "#E84A1C" }}>{errors[q.key]}</p>
                )}
              </div>
            ))}
          </div>

          {submitError && (
            <p className="mt-4 text-sm" style={{ color: "#E84A1C" }}>{submitError}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-6 rounded-[12px] py-3 text-sm font-semibold transition-opacity disabled:opacity-60"
            style={{ backgroundColor: "#E84A1C", color: "#F5F0E8" }}
          >
            {loading ? "Enviando..." : "Enviar feedback"}
          </button>
        </form>
      </div>
    </main>
  );
}
