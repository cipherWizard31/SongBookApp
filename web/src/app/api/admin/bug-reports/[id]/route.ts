import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  try {
    const body = await req.json();
    const status = body?.status === 'resolved' ? 'resolved' : 'open';
    const report = await prisma.bugReport.update({
      where: { id },
      data: { status },
    });
    return NextResponse.json({ report });
  } catch {
    return NextResponse.json({ error: 'Bug report not found' }, { status: 404 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  try {
    await prisma.bugReport.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Bug report not found' }, { status: 404 });
  }
}

