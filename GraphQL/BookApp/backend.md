backend->>>




## 🧠 Goal

We'll build the same basic app:

* A GraphQL server that returns a list of books.
* Using **Apollo Server** and **modern ES Modules** (`import` instead of `require`)
* Explained **step-by-step**

---

## 🛠 Step 1: Setup the Backend

### 1️⃣ Create project folder

```bash
mkdir apollo-graphql-api
cd apollo-graphql-api
npm init -y
```

---

### 2️⃣ Enable ES Modules in Node.js

Edit your `package.json` and add:

```json
"type": "module"
```

This allows us to use `import`/`export` instead of `require`.

---

### 3️⃣ Install Apollo Server and GraphQL

```bash
npm install @apollo/server graphql express body-parser cors
```

* `@apollo/server`: The Apollo GraphQL server
* `graphql`: Core GraphQL library
* `express`: Web framework (Apollo can use it as middleware)
* `body-parser`, `cors`: Needed for Express to handle POST requests and cross-origin requests

---

### 4️⃣ Create your file structure:

```plaintext
apollo-graphql-api/
├── index.js
└── data.js
```

---

## 📄 Step 2: Create Mock Data (`data.js`)

```js
// data.js
export const books = [
  { id: '1', title: 'The Hobbit', author: 'J.R.R. Tolkien' },
  { id: '2', title: '1984', author: 'George Orwell' },
];
```

* We're just exporting a simple array.
* `export const` lets us share this with other files.

---

## 📄 Step 3: Main Server File (`index.js`)

```js
// index.js
import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import cors from 'cors';
import bodyParser from 'body-parser';
import { books } from './data.js';

// 1️⃣ Define type definitions (GraphQL schema)
const typeDefs = `#graphql
  type Book {
    id: ID
    title: String
    author: String
  }

  type Query {
    books: [Book]
  }
`;

// 2️⃣ Define resolver functions
const resolvers = {
  Query: {
    books: () => books,
  },
};

// 3️⃣ Create Apollo server
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// 4️⃣ Start the server with Express
const app = express();

async function startApolloServer() {
  await server.start();

  // Apply Apollo middleware to Express
  app.use(
    '/graphql',
    cors(),
    bodyParser.json(),
    expressMiddleware(server)
  );

  app.listen(4000, () => {
    console.log('🚀 Apollo GraphQL server running at http://localhost:4000/graphql');
  });
}

startApolloServer();
```

---

### 🔍 Step-by-Step Explanation

#### 🧱 TypeDefs (Schema)

```js
const typeDefs = `#graphql
  type Book {
    id: ID
    title: String
    author: String
  }

  type Query {
    books: [Book]
  }
`;
```

* This is the schema: it tells clients what data is available.
* `books: [Book]` says "we have a list of Book objects".

#### 🧠 Resolvers

```js
const resolvers = {
  Query: {
    books: () => books,
  },
};
```

* This tells Apollo *how* to fetch data when someone queries `books`.

#### 🚀 Apollo Server

```js
const server = new ApolloServer({ typeDefs, resolvers });
```

* This sets up the server with your schema and logic.

#### 🔌 Middleware Integration

```js
app.use('/graphql', cors(), bodyParser.json(), expressMiddleware(server));
```

* This tells Express to serve GraphQL on `/graphql`.

---

### ✅ Run the server

```bash
node index.js
```

Go to [http://localhost:4000/graphql](http://localhost:4000/graphql) and run:

```graphql
{
  books {
    id
    title
    author
  }
}
```

---

## 🧪 Want More?

We can now:

* Add a **mutation** to add a new book
* Add a **query to get a book by ID**
* Hook up to a real **database**
* Create a **React frontend** using Apollo Client

Let me know how far you'd like to go with this and I’ll guide you every step of the way.











