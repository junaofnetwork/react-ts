import axios from 'axios';

export const API_URL = 'https://crudcrud.com/api/812d03db7f8d489b9923eeefcaa3cb0c/books';

export const fetchBooks = async () => {
    try {
        const response = await axios.get(API_URL);
        return response.data;
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error('Error fetching books: ' + message);
    }
};

export const addBook = async (book: any) => {
    try {
        const response = await axios.post(API_URL, book);
        return response.data;
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error('Error adding book: ' + message);
    }
};

export const deleteBook = async (id: string) => {
    try {
        await axios.delete(`${API_URL}/${id}`);
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        throw new Error('Error deleting book: ' + message);
    }
};