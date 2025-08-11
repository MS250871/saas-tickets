import Link from 'next/link';
import { urlPath } from '@/utils/url-helpers';
import { getSupabaseCookiesUtilClient } from '@/supabase-utils/cookiesUtilClient';
import { TICKET_STATUS } from '@/utils/constants';

async function TicketList({ tenant, searchParams }) {
  let page = 1;
  if (
    Number.isInteger(Number(searchParams.page)) &&
    Number(searchParams.page) > 0
  ) {
    page = Number(searchParams.page);
  }

  const supabase = await getSupabaseCookiesUtilClient();

  const noOfTickets = 5;

  let countStatement = supabase
    .from('tickets')
    .select('*', { count: 'exact', head: true })
    .eq('tenant', tenant);

  const startingIndex = (page - 1) * noOfTickets;
  const endingIndex = startingIndex + noOfTickets;

  let ticketStatement = supabase
    .from('tickets')
    .select('*')
    .eq('tenant', tenant);

  const searchValue = searchParams.search?.trim();
  if (searchValue) {
    const cleanSearchString = searchValue
      .replaceAll('"', '')
      .replaceAll('\\', '')
      .replaceAll('%', '');

    const postgrestSearchValue = `%${searchValue}%`;

    const postgrestFilterString =
      `title.ilike.${postgrestSearchValue}` +
      `, description.ilike.${postgrestSearchValue}`;

    countStatement = countStatement.or(postgrestFilterString);
    ticketStatement = ticketStatement.or(postgrestFilterString);
  }

  ticketStatement = ticketStatement
    .order('status', { ascending: true })
    .order('created_at', { ascending: false })
    .range(startingIndex, endingIndex - 1);

  const { count } = await countStatement;
  const { data: tickets, error } = await ticketStatement;

  const moreRows = count - page * noOfTickets > 0;

  return (
    <>
      <table className="striped">
        <thead>
          <tr>
            <th>ID</th>
            <th></th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}>
              <td>{ticket.id}</td>
              <td>
                <Link href={urlPath(`/tickets/details/${ticket.id}`, tenant)}>
                  {ticket.title}
                </Link>
              </td>
              <td>{TICKET_STATUS[ticket.status]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {page > 1 && (
          <div>
            <Link
              role="button"
              href={{ query: { page: page - 1, r: Math.random() } }}
            >
              Previous Page
            </Link>
          </div>
        )}
        {moreRows && (
          <div>
            <Link
              role="button"
              href={{
                query: {
                  page: page + 1,
                  r: Math.random(),
                  search: searchParams.search,
                },
              }}
            >
              Next Page
            </Link>
          </div>
        )}
      </div>
    </>
  );
}

export default TicketList;
