import { Suspense } from 'react';
import TicketList from './TicketList';
import { TicketFilters } from './TicketFilters';

export const dynamic = 'force-dynamic';

export default async function TicketListPage({ searchParams, params }) {
  const resolved_searchParams = await searchParams;
  const resolved_params = await params;
  const { tenant } = resolved_params;

  return (
    <div>
      <h2>Ticket List</h2>
      <TicketFilters tenant={tenant} />
      <Suspense
        fallback={<div aria-busy="true">Loading...</div>}
        key={JSON.stringify(resolved_searchParams)}
      >
        <TicketList
          tenant={resolved_params.tenant}
          searchParams={resolved_searchParams}
        />
      </Suspense>
    </div>
  );
}
