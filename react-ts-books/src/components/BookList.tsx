import React from 'react';
import BookItem from './BookItem';
import { Book } from '../types/book';

interface BookListProps {
  books: Book[];
  onRemove: (id: string) => void;
}

const BookList: React.FC<BookListProps> = ({ books, onRemove }) => {
  return (
    <div>
      <h2>Catlogo Da livraria</h2>
      <ul>
        {books.map((book) => (
          <BookItem key={book._id} book={book} onRemove={onRemove} />
        ))}
      </ul>
    </div>
  );
};

export default BookList;
