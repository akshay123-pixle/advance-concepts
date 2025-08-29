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
