import { NextResponse } from 'next/server';
import { buildUrl } from '@/utils/url-helpers';
import { sendOTPLink } from '@/utils/sendOTPLink';

export async function POST(req, { params }) {
  const resolved_params = await params;
  const tenant = resolved_params.tenant;

  const formData = await req.formData();
  const email = formData.get('email');
  const type = formData.get('type') === 'recovery' ? 'recovery' : 'magiclink';
  console.log(email, type, tenant);

  const errorURL = buildUrl(`/error?type=${type}`, tenant, req);
  const thanksURL = buildUrl(`/magic-thanks?type=${type}`, tenant, req);

  const otpsuccess = await sendOTPLink(email, type, tenant, req);

  if (!otpsuccess) {
    return NextResponse.redirect(errorURL, {
      status: 302,
    });
  } else {
    return NextResponse.redirect(thanksURL, {
      status: 302,
    });
  }
}
