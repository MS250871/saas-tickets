'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useRef, useState, useEffect } from 'react';

export function TicketFilters({ tenant }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchValue, setSearchValue] = useState(
    searchParams.get('search') || ''
  );

  const onSubmit = (e) => {
    e.preventDefault();
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      const updatedParams = new URLSearchParams(searchParams);
      if (searchValue.trim()) {
        updatedParams.set('search', searchValue);
      } else {
        updatedParams.delete('search');
      }
      updatedParams.set('page', 1);
      updatedParams.set('r', Math.random());

      router.push(`${pathname}?${updatedParams.toString()}`);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchValue]);

  return (
    <form onSubmit={onSubmit}>
      <div style={{ alignContent: 'center', display: 'flex', gap: '1rem' }}>
        <input
          type="search"
          onChange={(e) => setSearchValue(e.target.value)}
          id="search"
          name="search"
          placeholder="Search tickets..."
          required
          style={{ margin: 0, maxWidth: '480px' }}
        />
        {/* <button type="submit" role="button" style={{ width: 'auto' }}>
          Search
        </button> */}
      </div>
    </form>
  );
}
