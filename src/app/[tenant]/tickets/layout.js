import Nav from './Nav';
import TenantName from './TenantsName';

export default async function TicketsLayout({ children, params }) {
  const resolved_params = await params;
  return (
    <>
      <section style={{ borderBottom: '1px solid #ccc' }}>
        <TenantName tenant={resolved_params.tenant} />
        <Nav tenant={resolved_params.tenant} />
      </section>
      <section>{children}</section>
    </>
  );
}
