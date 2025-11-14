export interface Book {
  _id?: string;
  title: string;
  author: string;
  status: 'Lido' | 'Não lido';
}

interface BookFormProps {
    onAddBook: (book: Book) => void;
}

interface BookListProps {
    books: Book[];
    onRemoveBook: (id: string) => void;
}

interface BookItemProps {
    book: Book;
    onRemoveBook: (id: string) => void;
}