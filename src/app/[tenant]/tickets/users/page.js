import { FaUserCheck, FaUserLargeSlash } from 'react-icons/fa6';
import { getSupabaseCookiesUtilClient } from '@/supabase-utils/cookiesUtilClient';

async function UserList({ params }) {
  const resolved_params = await params;
  const supabase = await getSupabaseCookiesUtilClient();
  const { data: users, error } = await supabase.rpc('get_tenant_userlist', {
    tenant_id: resolved_params.tenant,
  });
  return (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Job</th>
          <th>Available</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.id}</td>
            <td
              style={{
                color: user.is_available ? 'green' : 'red',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              {user.is_available ? <FaUserCheck /> : <FaUserLargeSlash />}
              {user.full_name}
            </td>
            <td>{user.job_title}</td>
            <td>{user.is_available ? 'Yes' : 'No'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserList;
