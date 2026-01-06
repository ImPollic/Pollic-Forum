import db from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const { rows } = await db.query(`SELECT * from forum_account`);
    return NextResponse.json(rows);

  } catch (error) {
    
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao buscar accounts" },
      { status: 500 }
    );
  }
}