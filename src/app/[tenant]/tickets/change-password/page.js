'use client';

import { getSupabaseBrowserClient } from '@/supabase-utils/browserClient';
import { useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function ChangePasswordPage() {
  const passwordRef = useRef(null);
  const supabase = getSupabaseBrowserClient();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const value = passwordRef.current.value.trim();
    supabase.auth.updateUser({ password: value }).then((result) => {
      if (result.error) {
        alert('Password change failed. Please try again.');
      } else {
        alert('Password changed successfully!');
        passwordRef.current.value = '';
        router.push('/tickets');
      }
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <fieldset>
        <label htmlFor="password">
          New Password
          <input
            ref={passwordRef}
            type="password"
            id="password"
            name="password"
            required
          />
        </label>
      </fieldset>
      <button type="submit" style={{ marginTop: '1rem' }}>
        Reset Password
      </button>
    </form>
  );
}
