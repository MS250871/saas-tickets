'use client';
import { useRef } from 'react';

function CreateTicket() {
  const ticketTitleRef = useRef(null);
  const ticketDescriptionRef = useRef(null);
  return (
    <article>
      <h3>Create a New Ticket</h3>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert('TODO: Add a new ticket');
        }}
      >
        <input type="text" ref={ticketTitleRef} placeholder="Ticket Title" />
        <textarea
          ref={ticketDescriptionRef}
          placeholder="Ticket Description"
          rows={4}
        />
        <button type="submit">Create Ticket Now</button>
      </form>
    </article>
  );
}

export default CreateTicket;
