import { FaUserCheck, FaUserLargeSlash } from 'react-icons/fa6';

const users = [
  { id: 1, name: 'John Doe', job: 'Software Engineer', isAvailable: true },
  { id: 2, name: 'Jane Smith', job: 'Product Manager', isAvailable: false },
  { id: 3, name: 'Alice Johnson', job: 'UX Designer', isAvailable: true },
];

function UserList() {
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
                color: user.isAvailable ? 'green' : 'red',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              {user.isAvailable ? <FaUserCheck /> : <FaUserLargeSlash />}
              {user.name}
            </td>
            <td>{user.job}</td>
            <td>{user.isAvailable ? 'Yes' : 'No'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserList;
