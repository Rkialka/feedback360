import Link from "next/link";

export default function ObrigadoPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16" style={{ backgroundColor: "#0E0C08" }}>
      <div className="text-center max-w-md">
        <div className="flex items-center justify-center mb-6">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{ backgroundColor: "rgba(59,109,17,0.15)" }}
          >
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M6 16L13 23L26 10"
                stroke="#3B6D11"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-3" style={{ color: "#F5F0E8" }}>
          Enviado.
        </h1>
        <p className="text-base leading-relaxed mb-8" style={{ color: "#9A9488" }}>
          Obrigado pela honestidade. Esse tipo de feedback é raro e valioso.
        </p>

        <Link
          href="/"
          className="inline-block text-sm font-medium px-6 py-3 rounded-[12px] transition-opacity"
          style={{ backgroundColor: "#1A1916", color: "#F5F0E8", border: "1px solid #2E2C28" }}
        >
          ← Voltar ao início
        </Link>
      </div>
    </main>
  );
}
