'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { MdLogout } from 'react-icons/md';
import { getSupabaseBrowserClient } from '@/supabase-utils/browserClient';
import { useEffect } from 'react';
import { urlPath } from '@/utils/url-helpers';

export default function Nav({ tenant }) {
  const pathname = usePathname();
  const supabase = getSupabaseBrowserClient();
  const router = useRouter();

  const getPath = (subPath) => urlPath(subPath ?? '/', tenant);

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        router.push(getPath());
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  return (
    <nav>
      <ul>
        <li>
          <Link
            href={getPath('/tickets')}
            className={pathname === getPath('/tickets') ? 'contrast' : ''}
          >
            All Tickets
          </Link>
        </li>
        <li>
          <Link
            href={getPath('/tickets/new')}
            className={pathname === getPath('/tickets/new') ? 'contrast' : ''}
          >
            Create Ticket
          </Link>
        </li>
        <li>
          <Link
            href={getPath('/tickets/users')}
            className={pathname === getPath('/tickets/users') ? 'contrast' : ''}
          >
            User List
          </Link>
        </li>
      </ul>
      <ul>
        <li>
          <Link
            role="button"
            href={getPath('/logout')}
            prefetch={false}
            className="secondary"
            onClick={(e) => {
              e.preventDefault();
              supabase.auth.signOut();
            }}
          >
            Logout <MdLogout />
          </Link>
        </li>
      </ul>
    </nav>
  );
}
