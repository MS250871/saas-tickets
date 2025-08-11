import TicketDetails from './TicketDetails';
import { getSupabaseCookiesUtilClient } from '@/supabase-utils/cookiesUtilClient';
import { notFound } from 'next/navigation';

export default async function TicketDetailsPage({ params }) {
  const resolved_params = await params;
  const id = Number(resolved_params.id);

  const supabase = await getSupabaseCookiesUtilClient();

  const { data: ticket, error } = await supabase
    .from('tickets')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !ticket) return notFound();

  const supabase_user_id = (await supabase.auth.getUser()).data.user?.id;

  const { data: serviceUser } = await supabase
    .from('service_users')
    .select('id')
    .eq('supabase_user', supabase_user_id)
    .single();

  const isAuthor = serviceUser?.id === ticket.created_by;

  const { created_at, title, description, status, author_name } = ticket;

  const date = new Date(created_at).toLocaleString();

  return (
    <TicketDetails
      id={id}
      created_at={date}
      title={title}
      description={description}
      status={status}
      author_name={author_name}
      isAuthor={isAuthor}
      tenant={resolved_params.tenant}
    />
  );
}
