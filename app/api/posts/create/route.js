import db from '@/lib/db'
import { NextResponse } from 'next/server'
import { randomUUID } from 'crypto';
import { revalidatePath } from "next/cache"


export async function POST(request) {

  const form = await request.formData();
  const id = randomUUID();

  const [ 
      authorid,
      title,
      text
  ] = [
      form.get('authorid'),
      form.get('title'),
      form.get('text'),
  ]

  try {
    await db.query(`
      INSERT INTO forum_post (id, title, description, author_id, category_id) VALUES ($1, $2, $3, $4, '456def')
    `, [id, title, text, authorid ]);

    revalidatePath("/posts")

    return NextResponse.json({ success: true });

  } catch {

    return NextResponse.json(
      { success: false, error: 'Erro ao cadastrar post' },
      { status: 500 }
    );
  }
}