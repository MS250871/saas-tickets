import { getSupabaseCookiesUtilClient } from '@/supabase-utils/cookiesUtilClient';
import { NextResponse } from 'next/server';
import { buildUrl } from '@/utils/url-helpers';

export async function GET(req, { params }) {
  const resolved_params = await params;
  const tenant = resolved_params.tenant;
  const supabase = await getSupabaseCookiesUtilClient();
  await supabase.auth.signOut();
  return NextResponse.redirect(buildUrl('/', tenant, req));
}
