import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16" style={{ backgroundColor: "#0E0C08" }}>
      <div className="w-full max-w-2xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-bold mb-2" style={{ color: "#F5F0E8" }}>
            Renato Kialka
          </h1>
          <p className="text-base" style={{ color: "#9A9488" }}>
            Choose the type of evaluation you want to give
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link href="/curriculo" className="block">
            <div
              className="rounded-[12px] border p-8 h-full flex flex-col justify-between"
              style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}
            >
              <div>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: "rgba(232,74,28,0.1)" }}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 4h12M4 8h12M4 12h8" stroke="#E84A1C" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <h2 className="text-lg font-semibold mb-2" style={{ color: "#F5F0E8" }}>
                  Resume Evaluation
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: "#9A9488" }}>
                  Rate the skills, achievements, and profile described in Renato&apos;s resume based on your experience working with him.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs" style={{ color: "#5C5A54" }}>~3 minutes</span>
                <span className="text-sm font-medium" style={{ color: "#E84A1C" }}>Evaluate →</span>
              </div>
            </div>
          </Link>

          <Link href="/feedback" className="block">
            <div
              className="rounded-[12px] border p-8 h-full flex flex-col justify-between"
              style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}
            >
              <div>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4" style={{ backgroundColor: "rgba(232,74,28,0.1)" }}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 2C5.58 2 2 5.13 2 9c0 2.38 1.19 4.47 3 5.74V17l2.89-1.45C8.56 15.83 9.26 16 10 16c4.42 0 8-3.13 8-7s-3.58-7-8-7z" stroke="#E84A1C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h2 className="text-lg font-semibold mb-2" style={{ color: "#F5F0E8" }}>
                  360 Feedback
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: "#9A9488" }}>
                  Share your honest perspective on Renato&apos;s strengths, areas for improvement, and ideal environment.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs" style={{ color: "#5C5A54" }}>~5 minutes</span>
                <span className="text-sm font-medium" style={{ color: "#E84A1C" }}>Respond →</span>
              </div>
            </div>
          </Link>
        </div>

        <p className="text-center text-xs mt-8" style={{ color: "#5C5A54" }}>
          100% anonymous. No identifying data is collected.
        </p>
      </div>
    </main>
  );
}
