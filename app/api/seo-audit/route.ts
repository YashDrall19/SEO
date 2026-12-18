import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const requiredStrings = ['name', 'mobile', 'countryName', 'countryCode', 'email', 'website', 'industry', 'subIndustry'] as const;

export async function POST(request: Request) {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json({ error: 'Audit submission is not configured.' }, { status: 500 });
  }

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

  const name = payload.name as string;
  const mobile = payload.mobile as string;
  const countryName = payload.countryName as string;
  const countryCode = payload.countryCode as string;
  const email = payload.email as string;
  const website = payload.website as string;
  const industry = payload.industry as string;
  const subIndustry = payload.subIndustry as string;
  const designation = payload.designation as string;

  const supabase = createClient(supabaseUrl, serviceRoleKey);
  const { error } = await supabase.from('seo_audit_requests').insert({
    name: name.trim(),
    mobile: mobile.trim(),
    country_name: countryName.trim(),
    country_code: countryCode.trim(),
    email: email.trim(),
    website: website.trim(),
    designation: designation.trim(),
    industry: industry.trim(),
    sub_industry: subIndustry.trim(),
  });

  if (error) {
    console.error('Failed to insert SEO audit request', error);
    return NextResponse.json({ error: 'We could not save your audit request.' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
