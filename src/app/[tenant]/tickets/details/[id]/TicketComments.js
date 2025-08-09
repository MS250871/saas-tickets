'use client';
import { useRef } from 'react';
import classes from './TicketDetails.module.css';
const comments = [
  {
    author: 'John Doe',
    date: '2025-12-10',
    content: 'This is a comment from John.',
  },
  {
    author: 'Jane Smith',
    date: '2025-12-11',
    content: 'This is another comment from Jane.',
  },
];
export function TicketComments() {
  const commentRef = useRef();
  return (
    <footer>
      <h4>Comments</h4>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert('To do: Add comment');
        }}
      >
        <textarea ref={commentRef} rows={4} placeholder="Add a comment..." />
        <button type="submit">Add comment</button>
      </form>

      <section>
        {comments.map((comment, index) => (
          <article key={index} className={classes.comment}>
            <strong>{comment.author}</strong>
            <time>{comment.date}</time>
            <p>{comment.content}</p>
          </article>
        ))}
      </section>
    </footer>
  );
}
