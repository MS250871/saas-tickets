import TenantForm from './TicketForm';

async function CreateTicket({ params }) {
  const resolved_params = await params;
  const { tenant } = resolved_params;

  return <TenantForm tenant={tenant} />;
}

export default CreateTicket;
