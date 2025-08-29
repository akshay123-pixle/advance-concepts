// Import required modules
const express = require("express");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@apollo/server/express4");
const bodyParser = require("body-parser");
const cors = require("cors");

// Create an Express app
const app = express();

// Define some mock data
const USERS = [
  { id: "1", name: "John Doe", email: "john@example.com" },
  { id: "2", name: "Jane Smith", email: "jane@example.com" },
  { id: "3", name: "akki", email: "jane@example.com" },
];

const TODOS = [
  { id: "1", title: "Learn GraphQL", completed: false, userId: "1" },
  { id: "2", title: "Build a project", completed: true, userId: "2" },
];

// Define the GraphQL schema
const typeDefs = `
  type User {
    id: ID!
    name: String!
  }

  type Todo {
    id: ID!
    title: String!
    completed: Boolean!
    user: User
  }

  type Query {
    getTodos: [Todo]
    getUsers: [User]
    getUser(id: ID!): User
  }
`;

// Define resolvers (functions to fetch data)
const resolvers = {
  Todo: {
    user: (todo) => USERS.find((user) => user.id === todo.userId),
  },
  Query: {
    getTodos: () => TODOS,
    getUsers: () => USERS,
    getUser: (parent, { id }) => USERS.find((user) => user.id === id),
  },
};


const server = new ApolloServer({
  typeDefs,
  resolvers,
});

// Start the server
async function startServer() {
  await server.start();

  // Use middleware
  app.use(cors());
  app.use(bodyParser.json());
  app.use("/graphql", expressMiddleware(server));

  // Start the Express server
  app.listen(8000, () => {
    console.log("Server is running on http://localhost:8000/graphql");
  });
}

startServer();