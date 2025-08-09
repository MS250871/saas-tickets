import TicketList from './TicketList';
const dummyData = [
  {
    id: 1,
    title: 'Write supabase book',
    description: 'Write a book about supabase',
    status: 'open',
    author: 'Munir',
  },
  {
    id: 2,
    title: 'Create a new project',
    description: 'Start a new project with Next.js',
    status: 'in-progress',
    author: 'Alice',
  },
  {
    id: 3,
    title: 'Fix bugs in the app',
    description: 'Resolve issues reported by users',
    status: 'closed',
    author: 'Bob',
  },
  {
    id: 4,
    title: 'Design the UI',
    description: 'Create a user-friendly interface',
    status: 'open',
    author: 'Charlie',
  },
  {
    id: 5,
    title: 'Implement authentication',
    description: 'Set up user authentication',
    status: 'in-progress',
    author: 'Dave',
  },
];

export default async function TicketListPage({ params }) {
  const resolved_params = await params;
  return (
    <div>
      <h2>Ticket List</h2>
      <TicketList tickets={dummyData} tenant={resolved_params.tenant} />
    </div>
  );
}
