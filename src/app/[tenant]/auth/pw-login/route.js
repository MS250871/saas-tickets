import { NextResponse } from 'next/server';
import { getSupabaseCookiesUtilClient } from '@/supabase-utils/cookiesUtilClient';
import { buildUrl } from '@/utils/url-helpers';

export async function POST(req, { params }) {
  const resolved_params = await params;
  const tenant = resolved_params.tenant;
  //get form data from the request
  const formData = await req.formData();
  const email = formData.get('email');
  const password = formData.get('password');
  const tenantUrl = (path) => buildUrl(path, tenant, req);
  // initialize supabase client
  const supabase = await getSupabaseCookiesUtilClient();
  // sign in with email and password
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password,
  });
  // check for errors and user data
  const userData = data?.user;
  // if there is an error or no user data, redirect to error page
  if (
    error ||
    !userData ||
    !Array.isArray(userData.app_metadata?.tenants) ||
    !userData.app_metadata?.tenants.includes(tenant)
  ) {
    await supabase.auth.signOut();
    return NextResponse.redirect(tenantUrl('/error?type=login-failed'), {
      status: 302,
    });
  }
  // if login is successful, redirect to tickets page
  return NextResponse.redirect(tenantUrl('/tickets'), {
    status: 302,
  });
}
