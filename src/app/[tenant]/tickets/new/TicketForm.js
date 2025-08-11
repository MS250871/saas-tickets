'use client';
import { useRef, useState, useEffect } from 'react';
import { getSupabaseBrowserClient } from '@/supabase-utils/browserClient';
import { urlPath } from '@/utils/url-helpers';
import { useRouter } from 'next/navigation';

function TicketForm({ tenant }) {
  const ticketTitleRef = useRef(null);
  const ticketDescriptionRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const supabase = getSupabaseBrowserClient();
  const router = useRouter();

  useEffect(() => {
    router.prefetch(urlPath(`/tickets/details/[id]`, tenant));
  }, [router, tenant]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const title = ticketTitleRef.current.value;
    const description = ticketDescriptionRef.current.value;
    if (title.trim().length > 4 || description.trim().length > 9) {
      setIsLoading(true);
      supabase
        .from('tickets')
        .insert([{ title, description, tenant }])
        .select()
        .single()
        .then(({ data, error }) => {
          if (error) {
            setIsLoading(false);
            alert('Could not create ticket.');
            console.error('Error details:', error);
          } else {
            setIsLoading(false);
            ticketTitleRef.current.value = '';
            ticketDescriptionRef.current.value = '';
            router.push(urlPath(`/tickets/details/${data.id}`, tenant));
          }
        });
    } else {
      alert(
        'A title must be at least 5 characters long and description at least 10 characters long.'
      );
      return;
    }
  };

  return (
    <article>
      <h3>Create a New Ticket</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          ref={ticketTitleRef}
          disabled={isLoading}
          placeholder="Ticket Title"
        />
        <textarea
          ref={ticketDescriptionRef}
          placeholder="Ticket Description"
          rows={4}
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading} aria-busy={isLoading}>
          Create Ticket Now
        </button>
      </form>
    </article>
  );
}

export default TicketForm;
