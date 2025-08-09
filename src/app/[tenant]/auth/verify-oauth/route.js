import { getSupabaseCookiesUtilClient } from '@/supabase-utils/cookiesUtilClient';
import { buildUrl } from '@/utils/url-helpers';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  const resolved_params = await params;
  const { tenant } = resolved_params;

  const url = new URL(request.url);

  const supabase = await getSupabaseCookiesUtilClient();
  const { data: sessionData, error: sessionError } =
    await supabase.auth.exchangeCodeForSession(url.searchParams.get('code'));

  if (sessionError) {
    return NextResponse.redirect(
      buildUrl('/error?type=login-failed', tenant, request)
    );
  }

  return NextResponse.json({
    session: sessionData.session,
  });
}
