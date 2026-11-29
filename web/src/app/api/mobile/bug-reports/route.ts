import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { validateMobileApiKey } from '@/lib/api-auth';

export async function POST(req: NextRequest) {
  if (!validateMobileApiKey(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const title = typeof body?.title === 'string' ? body.title.trim() : '';
    const description =
      typeof body?.description === 'string' ? body.description.trim() : '';

    if (!title || !description) {
      return NextResponse.json(
        { error: 'title and description are required' },
        { status: 400 }
      );
    }

    const report = await prisma.bugReport.create({
      data: {
        installId: typeof body.installId === 'string' ? body.installId : null,
        userName: typeof body.userName === 'string' ? body.userName.trim() || null : null,
        platform: typeof body.platform === 'string' ? body.platform : null,
        appVersion: typeof body.appVersion === 'string' ? body.appVersion : null,
        title,
        category: typeof body.category === 'string' ? body.category : 'General',
        description,
      },
    });

    return NextResponse.json({ ok: true, id: report.id }, { status: 201 });
  } catch (error) {
    console.error('Bug report error:', error);
    return NextResponse.json(
      { error: 'Failed to save bug report' },
      { status: 500 }
    );
  }
}

