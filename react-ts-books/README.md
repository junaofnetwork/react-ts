# React TypeScript Book Catalog

This project is a simple React application built with TypeScript that allows users to manage a catalog of books. Users can list, add, and remove books using the CRUD operations provided by the crudcrud.com API.

## Project Structure

```
react-ts-books
├── public
│   └── index.html          # Main HTML file
├── src
│   ├── main.tsx           # Entry point of the application
│   ├── App.tsx            # Main application component
│   ├── index.css          # Global styles
│   ├── assets
│   │   └── styles.css     # Additional styles for components
│   ├── components
│   │   ├── BookList.tsx   # Component to display the list of books
│   │   ├── BookForm.tsx   # Component for adding new books
│   │   └── BookItem.tsx   # Component representing a single book
│   ├── services
│   │   └── api.ts         # API interaction functions
│   ├── hooks
│   │   └── useBooks.ts    # Custom hook for managing book data
│   └── types
│       └── book.ts        # TypeScript interfaces for book structure
├── package.json            # Project metadata and dependencies
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
├── .gitignore              # Files to ignore in Git
└── README.md               # Project documentation
```

## Features

- **List Books**: Fetch and display a list of books from the API.
- **Add Book**: A form to add new books with title, author, and status (Read/Not Read).
- **Remove Book**: Ability to delete a book from the list.
- **Update Status** (Optional): Change the status of a book between Read and Not Read.

## Getting Started

1. Clone the repository:
   ```
   git clone <repository-url>
   cd react-ts-books
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000` to view the application.

## API Integration

This application uses the crudcrud.com API for managing book data. You will need to create an endpoint on crudcrud.com and replace the placeholder in the `src/services/api.ts` file with your unique API URL.

## License

This project is open-source and available under the [MIT License](LICENSE).