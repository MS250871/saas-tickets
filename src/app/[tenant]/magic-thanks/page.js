import Link from 'next/link';
import { urlPath } from '@/utils/url-helpers';

export default async function MagicLinkSuccessPage({ searchParams, params }) {
  const resolved_searchParams = await searchParams;
  const { type } = resolved_searchParams;
  const resolved_params = await params;
  const tenant = resolved_params.tenant;
  const isRecovery = type === 'recovery';
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>{isRecovery ? 'Password Recovery' : 'Magic Link'} is on it's way!</h1>
      <p>
        {isRecovery
          ? 'We have sent you an email with a link to reset your password.'
          : 'We have sent you an email with a link to log in.'}
      </p>
      <p>Thanks! You should get in just a few seconds.</p>
      <br />
      <br />
      <Link href={urlPath(`/`, tenant)}>Go back</Link>
    </div>
  );
}
