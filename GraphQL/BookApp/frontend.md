Great! Let's now build a **frontend** using **React + Apollo Client** to talk to our **Apollo GraphQL Server** we built earlier.

We'll keep it **modern, simple, and clean**, using functional components, `useEffect`, and `@apollo/client`.

---

## 🎨 Goal

* Use **Apollo Client** to fetch `books` from `http://localhost:4000/graphql`
* Display the list of books

---

## 🛠 Step 1: Set up React App

You can use **Vite** (faster) or **Create React App**. Here, we’ll use Vite.

### ✅ Using Vite

```bash
npm create vite@latest graphql-books-frontend -- --template react
cd graphql-books-frontend
npm install
```

---

## 🔌 Step 2: Install Apollo Client

```bash
npm install @apollo/client graphql
```

---

## 📁 Project Structure

Your folder should now look like:

```
graphql-books-frontend/
├── index.html
├── src/
│   ├── main.jsx
│   └── App.jsx
├── package.json
```

---

## 📄 Step 3: Setup Apollo Client in `main.jsx`

```jsx
// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
} from '@apollo/client';

// 1️⃣ Create Apollo Client instance
const client = new ApolloClient({
  uri: 'http://localhost:4000/graphql', // GraphQL server URL
  cache: new InMemoryCache(),           // Apollo stores data in memory
});

// 2️⃣ Wrap App with ApolloProvider to give access to GraphQL
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </React.StrictMode>
);
```

---

## 📄 Step 4: Query and Display Data in `App.jsx`

```jsx
// src/App.jsx
import { gql, useQuery } from '@apollo/client';

// 1️⃣ Define the GraphQL query
const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      title
      author
    }
  }
`;

function App() {
  // 2️⃣ Run the query using useQuery hook
  const { loading, error, data } = useQuery(GET_BOOKS);

  if (loading) return <p>Loading books...</p>;
  if (error) return <p>Error: {error.message}</p>;

  // 3️⃣ Render the book list
  return (
    <div style={{ padding: '2rem' }}>
      <h1>📚 Book List</h1>
      {data.books.map(book => (
        <div key={book.id} style={{ marginBottom: '1rem' }}>
          <strong>{book.title}</strong> <br />
          <em>{book.author}</em>
        </div>
      ))}
    </div>
  );
}

export default App;
```

---

### 🔍 What's happening?

#### `gql`:

We use the `gql` tag to write a GraphQL query like this:

```graphql
{
  books {
    id
    title
    author
  }
}
```

#### `useQuery`:

Apollo gives us a hook to fetch data. It returns:

* `loading`: true while fetching
* `error`: if something goes wrong
* `data`: actual result

---

## 🧪 Run the app

```bash
npm run dev
```

Go to [http://localhost:5173](http://localhost:5173) (or whichever port Vite shows).

You should see the list of books from your backend.

---

## ✅ Recap

* We used **Apollo Client** to query a GraphQL API
* The frontend is fully synced with the backend's GraphQL schema
* We used modern tools: React + Vite + Apollo Client + ES Modules

---

## 🔁 What’s Next?

Would you like to:

* Add a form to **add a new book** (Mutation)?
* Add loading spinners or better error handling?
* Use a more complex schema or pagination?

Let me know, and I’ll walk you through it step-by-step again.









