"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Incorrect password");
        setLoading(false);
        return;
      }

      router.push("/admin/curriculo");
    } catch {
      setError("Connection error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16" style={{ backgroundColor: "#0E0C08" }}>
      <div className="w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-1 text-center" style={{ color: "#F5F0E8" }}>
          Admin
        </h1>
        <p className="text-sm text-center mb-8" style={{ color: "#9A9488" }}>
          Restricted access
        </p>

        <div className="rounded-[12px] border p-6" style={{ backgroundColor: "#1A1916", borderColor: "#2E2C28" }}>
          <form onSubmit={handleSubmit}>
            <label className="block mb-1 text-sm font-medium" style={{ color: "#F5F0E8" }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password..."
              className="w-full rounded-[8px] border px-3 py-2 text-sm mb-4 focus:outline-none focus:ring-1"
              style={{
                backgroundColor: "#0E0C08",
                borderColor: error ? "#E84A1C" : "#2E2C28",
                color: "#F5F0E8",
              }}
              autoFocus
            />

            {error && (
              <p className="mb-4 text-sm" style={{ color: "#E84A1C" }}>{error}</p>
            )}

            <button
              type="submit"
              disabled={loading || !password}
              className="w-full rounded-[12px] py-2.5 text-sm font-semibold transition-opacity disabled:opacity-60"
              style={{ backgroundColor: "#E84A1C", color: "#F5F0E8" }}
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
