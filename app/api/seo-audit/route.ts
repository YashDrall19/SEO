import { NextResponse } from 'next/server';

const BACKEND_API_URL =
  (process.env.BACKEND_API_URL || process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1').replace(/\/+$/, '');

const requiredStrings = ['name', 'mobile', 'countryName', 'countryCode', 'email', 'website', 'industry', 'subIndustry'] as const;

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
    }
    payload = body as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  for (const key of requiredStrings) {
    const value = payload[key];
    if (typeof value !== 'string' || !value.trim()) {
      return NextResponse.json({ error: `Missing required field: ${key}.` }, { status: 400 });
    }
  }

  if (typeof payload.designation !== 'string') {
    return NextResponse.json({ error: 'Invalid designation.' }, { status: 400 });
  }

  try {
    const forwardedFor = request.headers.get('x-forwarded-for') || '';
    const resp = await fetch(`${BACKEND_API_URL}/analytics/public/enquiries/`, {
      method: 'POST',
      redirect: 'error',
      cache: 'no-store',
      signal: AbortSignal.timeout(15000),
      headers: {
        'Content-Type': 'application/json',
        ...(forwardedFor ? { 'X-Forwarded-For': forwardedFor } : {}),
      },
      body: JSON.stringify({
        name: (payload.name as string).trim(),
        mobile: (payload.mobile as string).trim(),
        country_name: (payload.countryName as string).trim(),
        country_code: (payload.countryCode as string).trim(),
        email: (payload.email as string).trim(),
        website: (payload.website as string).trim(),
        designation: (payload.designation as string).trim(),
        industry: (payload.industry as string).trim(),
        sub_industry: (payload.subIndustry as string).trim(),
        source: 'audit_form',
      }),
    });

    if (!resp.ok) {
      const errData = await resp.json().catch(() => null);
      return NextResponse.json(
        { error: errData?.error?.message || 'We could not save your audit request.' },
        { status: resp.status },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    console.error('Could not forward the SEO audit enquiry.');
    return NextResponse.json({ error: 'We could not save your audit request.' }, { status: 500 });
  }
}
