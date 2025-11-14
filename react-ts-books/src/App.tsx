import React, { useEffect, useState } from 'react';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import { Book } from './types/book';
import { fetchBooks, addBook, deleteBook } from './services/api';


const App: React.FC = () => {
    const [books, setBooks] = useState<Book[]>([]);

    useEffect(() => {
        const loadBooks = async () => {
            const fetchedBooks = await fetchBooks();
            setBooks(fetchedBooks);
        };
        loadBooks();
    }, []);

    const handleAddBook = async (newBook: Omit<Book, "_id">) => {
    const addedBook = await addBook(newBook);
    setBooks(prevBooks => [...prevBooks, addedBook]);
};


    const handleRemoveBook = async (id: string) => {
        await deleteBook(id);
        setBooks((prevBooks) => prevBooks.filter((book) => book._id !== id));
    };

    const [search, setSearch] = useState("");

const filteredBooks = books.filter(book =>
  book.title.toLowerCase().includes(search.toLowerCase())
);


    return (
        <div className="container">
  <h1>Catalogo De Livro João Bosco</h1>
  <BookForm onAddBook={handleAddBook} />
  <BookList books={books} onRemove={handleRemoveBook} />

   <input
  type="text"
  placeholder="Buscar por título..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="search-input"
/>


<BookList books={filteredBooks} onRemove={handleRemoveBook} />

  
    </div>
    
    );
};

export default App;