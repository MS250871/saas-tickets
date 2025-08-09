import { NextResponse } from 'next/server';
import { getSupabaseCookiesUtilClient } from '@/supabase-utils/cookiesUtilClient';
import { buildUrl } from '@/utils/url-helpers';

export async function GET(request, { params }) {
  const resolved_params = await params;
  const tenant = resolved_params.tenant;

  const { searchParams } = new URL(request.url);
  const hashedToken = searchParams.get('hashed_token');
  const isRecovery = searchParams.get('type') === 'recovery';
  const isSignUp = searchParams.get('type') === 'signup';

  let verifyType = 'magiclink';
  if (isRecovery) {
    verifyType = 'recovery';
  } else if (isSignUp) {
    verifyType = 'signup';
  }

  const tenantUrl = (path) => buildUrl(path, tenant, request);
  const getRedirect = (path) =>
    NextResponse.redirect(tenantUrl(path), {
      status: 302,
    });

  const supabase = await getSupabaseCookiesUtilClient();
  const { error } = await supabase.auth.verifyOtp({
    type: verifyType,
    token_hash: hashedToken,
  });

  if (error) {
    return getRedirect('/error?type=invalid_magic_link');
  } else {
    if (isRecovery) {
      return getRedirect('/tickets/change-password');
    } else {
      return getRedirect('/tickets');
    }
  }
}
