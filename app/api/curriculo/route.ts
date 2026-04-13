import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const fields = ["c1", "c2", "c3", "c4", "c5", "c6", "r1", "r2", "r3", "r4", "r5", "p1", "p2", "p3", "p4"];

    for (const field of fields) {
      const val = body[field];
      if (val === undefined || val === null) {
        return NextResponse.json({ error: `Campo ${field} é obrigatório` }, { status: 400 });
      }
      const num = Number(val);
      if (isNaN(num) || num < 0 || num > 100) {
        return NextResponse.json({ error: `Campo ${field} deve ser um número entre 0 e 100` }, { status: 400 });
      }
    }

    const data: Record<string, number | string | null> = {};
    for (const field of fields) {
      data[field] = Math.round(Number(body[field]));
    }

    if (body.comment !== undefined && body.comment !== null) {
      data.comment = String(body.comment).trim() || null;
    }

    const { error } = await supabase.from("cv_evaluations").insert([data]);

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json({ error: "Erro ao salvar avaliação" }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("Error in POST /api/curriculo:", err);
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 });
  }
}
