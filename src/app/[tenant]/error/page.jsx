import Link from 'next/link';
import { urlPath } from '@/utils/url-helpers';

export default async function ErrorPage({ searchParams, params }) {
  const resolved_searchParams = await searchParams;
  const resolved_params = await params;
  const errorType = resolved_searchParams?.type;
  const tenant = resolved_params.tenant;

  console.log('error type in error page:', errorType, 'tenant:', tenant);

  const knownRegistrationErrors = [
    'register_mail_mismatch',
    'register_mail_exists',
    'register_unknown',
  ];

  const knownErrors = [
    'login-failed',
    'magiclink',
    'invalid_magic_link',
    'recovery',
    ...knownRegistrationErrors,
  ];

  const backLink = knownRegistrationErrors.includes(errorType)
    ? urlPath('/register', tenant)
    : urlPath('/', tenant);

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Ooops!</h1>
      {errorType === 'login-failed' && (
        <strong>Login was not successful. Please try again.</strong>
      )}
      {errorType === 'magiclink' && (
        <strong>
          Magic link sign-in failed. Please try again. Maybe you had a typo in
          your email?
        </strong>
      )}
      {errorType === 'invalid_magic_link' && (
        <strong>
          The magic link is invalid or has expired. Please request a new one.
        </strong>
      )}

      {errorType === 'recovery' && (
        <strong>
          Could not request new password. Maybe you had a typo in your E-Mail?
        </strong>
      )}

      {errorType === 'register_mail_mismatch' && (
        <strong>
          You are not legitimated to register an account with &nbsp;
          <u>{resolved_searchParams.email}</u>.
        </strong>
      )}

      {errorType === 'register_mail_exists' && (
        <strong>
          There is already an account registered with &nbsp;
          <u>{resolved_searchParams.email}</u>.
        </strong>
      )}

      {errorType === 'register_unknown' && (
        <strong>
          Sorry but an unknown error occured when trying to create an account.
        </strong>
      )}

      {!knownErrors.includes(errorType) && (
        <strong>
          Something went wrong. Please try again or contact support.
        </strong>
      )}

      <br />
      <br />

      <Link role="button" href={backLink}>
        Go back
      </Link>
    </div>
  );
}
