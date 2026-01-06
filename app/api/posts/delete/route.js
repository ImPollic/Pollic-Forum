import db from '@/lib/db'
import { NextResponse } from 'next/server'
import { randomUUID } from 'crypto';
import { revalidatePath } from "next/cache"


export async function DELETE(request) {

  const form = await request.formData();
  const id = form.get("id");

  try {
    await db.query(`
      DELETE FROM forum_post WHERE id = $1
    `, [id]);

    revalidatePath("/posts")

    return NextResponse.json({ success: true });

  } catch {

    return NextResponse.json(
      { success: false, error: 'Erro ao deletar post' },
      { status: 500 }
    );
  }
}