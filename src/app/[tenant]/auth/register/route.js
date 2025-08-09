import { buildUrl } from '@/utils/url-helpers';
import { NextResponse } from 'next/server';
import { getSupabaseAdminClient } from '@/supabase-utils/adminClient';
import { sendOTPLink } from '@/utils/sendOTPLink';

const emailRegex =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;

const isNonEmptyString = (value) =>
  typeof value === 'string' && value.trim() !== '';

export async function POST(req, { params }) {
  // get tenant from params
  const resolved_params = await params;
  const tenant = resolved_params.tenant;
  // get form data from request
  const formData = await req.formData();
  const name = formData.get('name');
  const email = formData.get('email');
  const password = formData.get('password');
  // validate formdata
  if (
    !isNonEmptyString(name) ||
    !isNonEmptyString(email) ||
    !isNonEmptyString(password) ||
    !emailRegex.test(email)
  ) {
    return NextResponse.redirect(buildUrl(`/error`, tenant, req));
  }
  // extract email host`
  const [, emailHost] = email.split('@');
  // check if email host matches tenant domain
  const supabaseAdmin = getSupabaseAdminClient();
  const { data, error: tenantError } = await supabaseAdmin
    .from('tenants')
    .select('*')
    .eq('id', tenant)
    .eq('domain', emailHost)
    .single();
  // create email string for redirect
  const safeEmailString = encodeURIComponent(email);
  // if tenant does not match email host, redirect to error page
  if (tenantError) {
    return NextResponse.redirect(
      buildUrl(
        `/error?type=register_mail_mismatch&email=${safeEmailString}`,
        tenant,
        req
      ),
      302
    );
  }
  // if tenant matches email host, create user - auth
  const { data: userData, error: userError } =
    await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      app_metadata: {
        tenants: [tenant],
      },
    });
  // if user creation fails, redirect to error page
  if (userError) {
    const userExists = userError.message.includes('already been registered');
    if (userExists) {
      return NextResponse.redirect(
        buildUrl(
          `/error?type=register_mail_exists&email=${safeEmailString}`,
          tenant,
          req
        ),
        302
      );
    } else {
      return NextResponse.redirect(
        buildUrl(`/error?type=register_unknown`, tenant, req),
        302
      );
    }
  }
  // if user creation is successful, create service user
  const { data: serviceUser } = await supabaseAdmin
    .from('service_users')
    .insert({
      full_name: name,
      supabase_user: userData.user.id,
    })
    .select()
    .single();
  // now create tenant permissions for the service user
  const { error: tpError } = await supabaseAdmin
    .from('tenant_permissions')
    .insert({
      tenant: tenant,
      service_user: serviceUser?.id,
    });
  // if tenant permissions creation fails, delete user and redirect to error page
  if (tpError) {
    await supabaseAdmin.auth.admin.deleteUser(userData.user.id);
    return NextResponse.redirect(buildUrl(`/error`, tenant, req), 302);
  }

  // if everything is successful, send activation link
  const otpsuccess = await sendOTPLink(email, 'signup', tenant, req);

  return NextResponse.redirect(
    buildUrl(`/registration-success?email=${safeEmailString}`, tenant, req),
    302
  );
}
