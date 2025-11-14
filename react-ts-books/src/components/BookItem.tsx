import React from 'react';
import { Book } from '../types/book';

interface BookItemProps {
  book: Book;
  onRemove: (id: string) => void;
}

const BookItem: React.FC<BookItemProps> = ({ book, onRemove }) => {
  return (
    <li>
      <strong>{book.title}</strong> — {book.author} ({book.status})
      <button onClick={() => onRemove(book._id!)}>Remover</button>
    </li>
  );
};

export default BookItem;
