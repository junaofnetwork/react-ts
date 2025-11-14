import { useEffect, useState } from 'react';
import axios from 'axios';
import { Book } from '../types/book';

const API_URL = 'https://crudcrud.com/api/SEU_ENDPOINT/livros';

const useBooks = () => {
    const [books, setBooks] = useState<Book[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await axios.get<Book[]>(API_URL);
                setBooks(response.data);
            } catch (err) {
                setError('Failed to fetch books');
            } finally {
                setLoading(false);
            }
        };

        fetchBooks();
    }, []);

    const addBook = async (newBook: Book) => {
        try {
            const response = await axios.post<Book>(API_URL, newBook);
            setBooks((prevBooks) => [...prevBooks, response.data]);
        } catch (err) {
            setError('Failed to add book');
        }
    };

    const removeBook = async (id: string) => {
        try {
            await axios.delete(`${API_URL}/${id}`);
            setBooks((prevBooks) => prevBooks.filter((book) => book._id !== id));
        } catch (err) {
            setError('Failed to remove book');
        }
    };

    return { books, loading, error, addBook, removeBook };
};

export default useBooks;