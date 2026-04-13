import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const requiredFields = ["q1", "q2", "q3", "q4"];
    for (const field of requiredFields) {
      if (!body[field] || String(body[field]).trim() === "") {
        return NextResponse.json({ error: `Campo ${field} é obrigatório` }, { status: 400 });
      }
    }

    const data: Record<string, string | null> = {
      q1: String(body.q1).trim(),
      q2: String(body.q2).trim(),
      q3: String(body.q3).trim(),
      q4: String(body.q4).trim(),
      q5: body.q5 ? String(body.q5).trim() || null : null,
    };

    const { error } = await supabase.from("feedback_360").insert([data]);

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json({ error: "Erro ao salvar feedback" }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("Error in POST /api/feedback:", err);
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 });
  }
}
