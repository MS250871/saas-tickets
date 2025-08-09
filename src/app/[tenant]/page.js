import { getSupabaseAdminClient } from '@/supabase-utils/adminClient';
import { Login } from './Login';
import { FORM_TYPES } from './formTypes';
import { notFound } from 'next/navigation';

export default async function LoginPage({ searchParams, params }) {
  const resolved_searchParams = await searchParams;
  const resolved_params = await params;
  const tenant = resolved_params.tenant;

  console.log(tenant);
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from('tenants')
    .select('*')
    .eq('id', tenant)
    .single();
  console.log(data);

  if (error || !data) {
    notFound();
  }

  const { name: tenantName, domain: tenantDomain } = data;

  const wantsMagicLink = resolved_searchParams?.magicLink === 'yes';
  const wantsPasswordRecovery =
    resolved_searchParams?.passwordRecovery === 'yes';

  let formType = FORM_TYPES.PASSWORD_LOGIN;
  if (wantsMagicLink) {
    formType = FORM_TYPES.MAGIC_LINK;
  } else if (wantsPasswordRecovery) {
    formType = FORM_TYPES.PASSWORD_RECOVERY;
  }
  return (
    <Login
      formType={formType}
      tenant={tenant}
      tenantName={tenantName}
      tenantDomain={tenantDomain}
    />
  );
}
