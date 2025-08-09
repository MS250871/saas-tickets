import { getSupabaseReqResClient } from './supabase-utils/reqResClient';
import { NextResponse } from 'next/server';
import { TENANT_MAP } from './tenant-map';
import { getHostnameAndPort, buildUrl } from './utils/url-helpers';

export async function middleware(req) {
  const { supabase } = getSupabaseReqResClient({ request: req });
  const session = await supabase.auth.getSession();

  const [hostname] = getHostnameAndPort(req);

  if (hostname in TENANT_MAP === false) {
    return NextResponse.rewrite(new URL('/not-found', req.url));
  }

  const requestedPath = req.nextUrl.pathname;
  const sessionUser = session.data?.session?.user;

  const tenant = TENANT_MAP[hostname];

  if (!/[a-z0-9-_]/i.test(tenant)) {
    return NextResponse.redirect(new URL('/not-found', req.url));
  }
  const applicationPath = requestedPath;

  if (applicationPath.startsWith('/tickets')) {
    if (!sessionUser) {
      return NextResponse.redirect(buildUrl(`/`, tenant, req), {
        status: 302,
      });
    } else if (
      !Array.isArray(sessionUser.app_metadata?.tenants) ||
      !sessionUser.app_metadata?.tenants.includes(tenant)
    ) {
      console.log('User is not part of the tenant:', tenant);
      return NextResponse.redirect(new URL(`/not-found`, req.url));
    }
  } else if (applicationPath === '/') {
    if (sessionUser) {
      return NextResponse.redirect(buildUrl(`/tickets`, tenant, req), {
        status: 302,
      });
    }
  }

  return NextResponse.rewrite(
    new URL(`/${tenant}${applicationPath}${req.nextUrl.search}`, req.url)
  );
}

export const config = {
  matcher: ['/tickets/:path*', '/logout', '/((?!.*\\.).*)'],
};
