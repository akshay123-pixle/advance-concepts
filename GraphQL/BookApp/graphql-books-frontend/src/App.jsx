import React, { useState } from "react";
import { gql, useQuery, useLazyQuery, useMutation } from "@apollo/client";

// Queries & mutations

const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      title
      author
    }
  }
`;

const GET_BOOK_BY_ID = gql`
  query GetBookById($id: ID!) {
    book(id: $id) {
      id
      title
      author
    }
  }
`;

const ADD_BOOK = gql`
  mutation AddBook($title: String!, $author: String!) {
    addBook(title: $title, author: $author) {
      id
      title
      author
    }
  }
`;

const UPDATE_BOOK = gql`
  mutation UpdateBook($id: ID!, $title: String, $author: String) {
    updateBook(id: $id, title: $title, author: $author) {
      id
      title
      author
    }
  }
`;

const DELETE_BOOK = gql`
  mutation DeleteBook($id: ID!) {
    deleteBook(id: $id) {
      id
      title
      author
    }
  }
`;

export default function App() {
  // Fetch all books
  const { loading, error, data, refetch } = useQuery(GET_BOOKS);

  // Lazy fetch book by id
  const [getBookById, { data: singleBookData, loading: loadingOne }] = useLazyQuery(GET_BOOK_BY_ID);

  // Mutations
  const [addBook] = useMutation(ADD_BOOK);
  const [updateBook] = useMutation(UPDATE_BOOK);
  const [deleteBook] = useMutation(DELETE_BOOK);

  // Local states for forms
  const [bookId, setBookId] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [newAuthor, setNewAuthor] = useState("");

  const [updateId, setUpdateId] = useState("");
  const [updateTitle, setUpdateTitle] = useState("");
  const [updateAuthor, setUpdateAuthor] = useState("");

  // Handlers
  const handleSearch = () => {
    if (bookId.trim() !== "") {
      getBookById({ variables: { id: bookId } });
    }
  };

  const handleAdd = async () => {
    if (!newTitle || !newAuthor) return alert("Title and Author required");
    await addBook({ variables: { title: newTitle, author: newAuthor } });
    setNewTitle("");
    setNewAuthor("");
    refetch();
  };

  const handleUpdate = async () => {
    if (!updateId) return alert("ID is required to update");
    await updateBook({ variables: { id: updateId, title: updateTitle || undefined, author: updateAuthor || undefined } });
    setUpdateId("");
    setUpdateTitle("");
    setUpdateAuthor("");
    refetch();
  };

  const handleDelete = async (id) => {
    await deleteBook({ variables: { id } });
    refetch();
  };

  if (loading) return <p>Loading books...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div style={{ padding: "2rem", maxWidth: 600, margin: "auto" }}>
      <h1>📚 Book List</h1>
      {data.books.length === 0 && <p>No books available.</p>}
      {data.books.map((book) => (
        <div key={book.id} style={{ marginBottom: "1rem", borderBottom: "1px solid #ccc", paddingBottom: "0.5rem" }}>
          <strong>{book.title}</strong> by <em>{book.author}</em> (ID: {book.id}){" "}
          <button onClick={() => handleDelete(book.id)} style={{ marginLeft: "1rem" }}>Delete</button>
        </div>
      ))}

      <hr />

      <h2>🔍 Search Book by ID</h2>
      <input
        type="text"
        placeholder="Enter book ID"
        value={bookId}
        onChange={(e) => setBookId(e.target.value)}
      />
      <button onClick={handleSearch} disabled={loadingOne}>Find Book</button>
      {loadingOne && <p>Loading book...</p>}
      {singleBookData?.book ? (
        <div style={{ marginTop: "1rem" }}>
          <h3>📘 Book Found:</h3>
          <p><strong>Title:</strong> {singleBookData.book.title}</p>
          <p><strong>Author:</strong> {singleBookData.book.author}</p>
        </div>
      ) : singleBookData && <p>Book not found with ID: {bookId}</p>}

      <hr />

      <h2>➕ Add New Book</h2>
      <input
        type="text"
        placeholder="Title"
        value={newTitle}
        onChange={(e) => setNewTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Author"
        value={newAuthor}
        onChange={(e) => setNewAuthor(e.target.value)}
        style={{ marginLeft: "0.5rem" }}
      />
      <button onClick={handleAdd}>Add Book</button>

      <hr />

      <h2>✏️ Update Book</h2>
      <input
        type="text"
        placeholder="Book ID"
        value={updateId}
        onChange={(e) => setUpdateId(e.target.value)}
      />
      <input
        type="text"
        placeholder="New Title (optional)"
        value={updateTitle}
        onChange={(e) => setUpdateTitle(e.target.value)}
        style={{ marginLeft: "0.5rem" }}
      />
      <input
        type="text"
        placeholder="New Author (optional)"
        value={updateAuthor}
        onChange={(e) => setUpdateAuthor(e.target.value)}
        style={{ marginLeft: "0.5rem" }}
      />
      <button onClick={handleUpdate}>Update Book</button>
    </div>
  );
}
