import { getSupabaseAdminClient } from '@/supabase-utils/adminClient';
import { urlPath } from '@/utils/url-helpers';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default async function RegisterPage({ params }) {
  const resolved_params = await params;
  const tenant = resolved_params.tenant;

  const supabaseAdmin = getSupabaseAdminClient();
  const { data: tenantData, error } = await supabaseAdmin
    .from('tenants')
    .select('*')
    .eq('id', tenant)
    .single();

  if (error || !tenantData) {
    return notFound();
  }
  const { name: tenantName } = tenantData;

  return (
    <form method="POST" action={urlPath('/auth/register', tenant)}>
      <article style={{ maxWidth: '480px', margin: 'auto' }}>
        <header>
          <strong>Create Account</strong>
          <div style={{ display: 'block', fontSize: '0.7em' }}>
            {tenantName}
          </div>
        </header>
        <fieldset>
          <label htmlFor="name">
            Your Name <input type="text" id="name" name="name" required />
          </label>
          <label htmlFor="email" style={{ marginTop: '1.25rem' }}>
            Your Email <input type="email" id="email" name="email" required />
          </label>
          <label htmlFor="password" style={{ marginTop: '1.25rem' }}>
            Your Password{' '}
            <input type="password" id="password" name="password" required />
          </label>
        </fieldset>
        <button type="submit">Register</button>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '1.25rem',
          }}
        >
          <small>Already have an account?</small>
          <Link href={urlPath('/', tenant)}>Log in</Link>
        </div>
      </article>
    </form>
  );
}
