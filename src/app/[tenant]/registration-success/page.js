import { urlPath } from '@/utils/url-helpers';
import Link from 'next/link';

export default async function RegistrationSuccessPage({
  searchParams,
  params,
}) {
  const resolved_searchParams = await searchParams;
  const email = resolved_searchParams?.email || '';
  const resolved_params = await params;
  const tenant = resolved_params.tenant;

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Registration Successful!</h1>
      <p>
        Please check your email {email} for a link to activate your account.
      </p>
      <Link role="button" href={urlPath('/', tenant)}>
        Login
      </Link>
    </div>
  );
}
