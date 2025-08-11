'use client';
import { getSupabaseBrowserClient } from '@/supabase-utils/browserClient';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { FORM_TYPES } from './formTypes';
import { urlPath } from '@/utils/url-helpers';
import { FcGoogle } from 'react-icons/fc';

export const Login = ({
  formType = 'magic-link',
  tenant,
  tenantName,
  tenantDomain,
}) => {
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const supabase = getSupabaseBrowserClient();
  const router = useRouter();

  const isPasswordRecovery = formType === FORM_TYPES.PASSWORD_RECOVERY;
  const isPasswordLogin = formType === FORM_TYPES.PASSWORD_LOGIN;
  const isMagicLinkLogin = formType === FORM_TYPES.MAGIC_LINK;

  const getPath = (subPath) => urlPath(subPath, tenant);

  const formAction = getPath(
    isPasswordLogin ? '/auth/pw-login' : '/auth/magic-link'
  );

  const loginBasePath = getPath('/');

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN') {
        const {
          data: { user },
        } = supabase.auth.getUser();
        const tenants = user?.app_metadata?.tenants || [];
        if (Array.isArray(tenants) && tenants.includes(tenant)) {
          router.push(getPath('/tickets'));
        } else {
          supabase.auth.signOut();
          alert('You are not authorized to access this tenant.');
        }
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleSubmit = (e) => {
    isPasswordLogin && e.preventDefault();
    if (isPasswordLogin) {
      supabase.auth
        .signInWithPassword({
          email: emailRef.current.value,
          password: passwordRef.current.value,
        })
        .then((result) => {
          !result.data?.user &&
            alert('Login failed. Please check your credentials.');
        });
    }
  };

  return (
    <form onSubmit={handleSubmit} action={formAction} method="POST">
      <input type="hidden" name="type" value={formType} />
      <article style={{ maxWidth: '480px', margin: 'auto' }}>
        <header>
          {' '}
          {isPasswordRecovery && <strong>Request new password</strong>}
          {!isPasswordRecovery && <strong>Login</strong>}
          <div style={{ display: 'block', fontSize: '0.875rem' }}>
            {tenantName}
          </div>
        </header>

        {isPasswordLogin && (
          <div>
            <button
              type="button"
              className="outline contrast"
              onClick={() => {
                supabase.auth.signInWithOAuth({
                  provider: 'google',
                  options: {
                    queryParams: {
                      access_type: 'offline',
                      prompt: 'consent',
                      hd: tenantDomain,
                    },
                    redirectTo: window.location.origin + '/auth/verify-oauth',
                  },
                });
              }}
            >
              <FcGoogle />
              <span style={{ marginLeft: '0.5rem' }}>Sign in with Google</span>
            </button>
            <small style={{ fontSize: '0.65rem' }}>
              Use only if your company uses google workspace
            </small>
            <p style={{ textAlign: 'center', margin: '2rem 0' }}>OR</p>
          </div>
        )}
        <fieldset>
          <label htmlFor="email">
            Email
            <input
              ref={emailRef}
              type="email"
              id="email"
              name="email"
              required
            />
          </label>
          {isPasswordLogin && (
            <label htmlFor="password" style={{ marginTop: '1.25rem' }}>
              Password
              <input
                ref={passwordRef}
                type="password"
                id="password"
                name="password"
              />
            </label>
          )}
          {isPasswordLogin && (
            <Link
              href={{
                pathname: loginBasePath,
                query: { passwordRecovery: 'yes' },
              }}
              style={{
                textAlign: 'left',
                display: 'block',
              }}
            >
              <small>Forgot password?</small>
            </Link>
          )}
        </fieldset>

        <button type="submit" style={{ marginTop: '3rem' }}>
          {isPasswordLogin && 'Sign in with Password'}
          {isPasswordRecovery && 'Request new password'}
          {isMagicLinkLogin && 'Sign in with Magic Link'}
        </button>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            flexDirection: 'column',
            gap: '6px',
            marginBottom: '1.25rem',
          }}
        >
          {!isPasswordLogin && (
            <Link
              href={{
                pathname: loginBasePath,
                query: { magicLink: 'no' },
              }}
            >
              <small>Login with password</small>
            </Link>
          )}
          {!isMagicLinkLogin && (
            <Link
              href={{
                pathname: loginBasePath,
                query: { magicLink: 'yes' },
              }}
            >
              <small>Login by magic link</small>
            </Link>
          )}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: '1.25rem',
            }}
          >
            <small>Don't have an account?</small>
            <Link href={urlPath('/register', tenant)}>Sign Up</Link>
          </div>
        </div>
      </article>
    </form>
  );
};
