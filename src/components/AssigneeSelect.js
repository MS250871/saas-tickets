'use client';

import { getSupabaseBrowserClient } from '@/supabase-utils/browserClient';
import { useEffect, useState } from 'react';

function AssigneeSelect({ tenant, onValueChange }) {
  const [users, setUsers] = useState([null]);
  const supabase = getSupabaseBrowserClient();

  useEffect(() => {
    supabase
      .rpc('get_tenant_userlist', { tenant_id: tenant })
      .then(({ data, error }) => {
        if (error) {
          console.error('Error fetching users:', error);
        } else {
          setUsers(data);
        }
      });
  }, []);

  return <div>AssigneeSelect</div>;
}

export default AssigneeSelect;
