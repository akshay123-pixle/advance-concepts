// index.js
import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import cors from "cors";
import bodyParser from "body-parser";
import { books } from "./data.js";

// 1️⃣ Define type definitions (GraphQL schema)
const typeDefs = `#graphql
  type Book {
    id: ID
    title: String
    author: String
  }

  type Query {
    books: [Book]
    book(id: ID!): Book
  }

  type Mutation {
    addBook(title: String!, author: String!): Book
    updateBook(id: ID!, title: String, author: String): Book
    deleteBook(id: ID!): Book
  }
`;


// 2️⃣ Define resolver functions
const resolvers = {
  Query: {
    books: () => books,
    book: (_, { id }) => books.find(book => book.id === id),
  },
  Mutation: {
    addBook: (_, { title, author }) => {
      const newBook = { id: String(books.length + 1), title, author };
      books.push(newBook);
      return newBook;
    },
    updateBook: (_, { id, title, author }) => {
      const book = books.find(b => b.id === id);
      if (!book) return null;
      if (title !== undefined) book.title = title;
      if (author !== undefined) book.author = author;
      return book;
    },
    deleteBook: (_, { id }) => {
      const index = books.findIndex(book => book.id === id);
      if (index === -1) return null;
      const deleted = books[index];
      books.splice(index, 1);
      return deleted;
    },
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
  app.use(cors());
  app.use(bodyParser.json()); // This is critical
  // Apply Apollo middleware to Express
  app.use("/graphql", expressMiddleware(server));

  app.listen(4000, () => {
    console.log(
      "🚀 Apollo GraphQL server running at http://localhost:4000/graphql"
    );
  });
}

startApolloServer();
