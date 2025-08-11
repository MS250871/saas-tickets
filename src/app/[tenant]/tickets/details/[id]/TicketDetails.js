'use client';
import { TicketComments } from './TicketComments';
import classes from './TicketDetails.module.css';
import { TICKET_STATUS } from '@/utils/constants';
import { getSupabaseBrowserClient } from '@/supabase-utils/browserClient';
import { useRouter } from 'next/navigation';
import { urlPath } from '@/utils/url-helpers';

function TicketDetails({
  id,
  created_at,
  title,
  description,
  status,
  author_name,
  isAuthor,
  tenant,
}) {
  const supabase = getSupabaseBrowserClient();
  const router = useRouter();
  return (
    <article className={classes.ticketDetails}>
      <header>
        <div className="grid">
          <div>
            <strong>#{id}</strong> -{' '}
            <strong className={classes.ticketStatusGreen}>
              {TICKET_STATUS[status]}
            </strong>
          </div>
          {isAuthor && (
            <button
              role="button"
              className="little-danger outline"
              onClick={() => {
                if (confirm('Are you sure you want to delete this ticket?')) {
                  supabase
                    .from('tickets')
                    .delete()
                    .eq('id', id)
                    .then(() => router.push(urlPath('/tickets', tenant)));
                } else {
                  // Do nothing
                }
              }}
            >
              Delete
            </button>
          )}
        </div>

        <br />
        <small className={classes.authorAndDate}>
          Created by <strong>{author_name}</strong> at <time>{created_at}</time>
        </small>
        <h2>{title}</h2>
      </header>
      <section>{description}</section>
      <TicketComments />
    </article>
  );
}

export default TicketDetails;
