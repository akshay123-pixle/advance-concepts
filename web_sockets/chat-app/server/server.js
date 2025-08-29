// server.js - Main entry point for our Express and Socket.io backend

// Import required packages
const express = require('express');            // Express is our web server framework
const http = require('http');                  // HTTP module to create a server
const socketIo = require('socket.io');         // Socket.io for real-time communication
const cors = require('cors');                  // CORS middleware to allow cross-origin requests

// Create our Express app
const app = express();
const server = http.createServer(app);         // Create HTTP server using Express app
const io = socketIo(server, {                  // Initialize Socket.io with CORS settings
  cors: {
    origin: "*",                               // Allow connections from any origin
    methods: ["GET", "POST"]                   // Allow these HTTP methods
  }
});

// Middleware setup
app.use(express.json());                       // Parse JSON request bodies
app.use(cors());                               // Enable CORS for all routes

// In-memory data stores (in a real app, you'd use a database)
const users = {};                              // Store user information: { socketId: { username, id } }
const groups = {};                             // Store group information: { groupId: { name, members: [] } }
const privateMessages = [];                    // Store private messages between users
const groupMessages = [];                      // Store messages sent within groups

// Socket.io event handling - this runs when a client connects
io.on('connection', (socket) => {
  console.log('New client connected:', socket.id);

  // Event: When a user joins and registers their username
  socket.on('registerUser', (username) => {
    // Store user data with their socket ID
    users[socket.id] = { 
      username, 
      id: socket.id 
    };
    
    console.log("users",users);
    
    // Send back confirmation with their ID
    socket.emit('userRegistered', { 
      id: socket.id, 
      username 
    });
    
    // Broadcast to all clients that a new user has joined
    io.emit('userList', Object.values(users));
    
    console.log(`User registered: ${username} with ID: ${socket.id}`);
  });

  // Event: User creates a new group
  socket.on('createGroup', ({ groupName, members }) => {
    // Generate a unique group ID
    const groupId = 'group_' + Date.now();
    
    // Create the group and add the creator
    groups[groupId] = {
      id: groupId,
      name: groupName,
      createdBy: socket.id,
      members: [...members, socket.id]  // Add the creator and selected members
    };
    
    // Send confirmation back to the creator
    socket.emit('groupCreated', groups[groupId]);
    
    // Notify all members that they've been added to the group
    groups[groupId].members.forEach(memberId => {
      io.to(memberId).emit('addedToGroup', groups[groupId]);
    });
    
    console.log(`Group created: ${groupName} with ID: ${groupId}`);
  });

  // Event: User sends a message to a group
  socket.on('sendGroupMessage', ({ groupId, content }) => {
    // Check if the group exists and the user is a member
    if (groups[groupId] && groups[groupId].members.includes(socket.id)) {
      // Create a message object
      const message = {
        id: Date.now(),
        groupId,
        sender: socket.id,
        senderName: users[socket.id].username,
        content,
        timestamp: new Date().toISOString()
      };
      
      // Store the message
      groupMessages.push(message);
      
      // Send the message to all group members
      groups[groupId].members.forEach(memberId => {
        io.to(memberId).emit('newGroupMessage', message);
      });
      
      console.log(`Group message sent to ${groups[groupId].name} by ${users[socket.id].username}`);
    } else {
      // If user is not authorized, send an error
      socket.emit('error', 'You are not authorized to send messages to this group');
    }
  });

  // Event: User sends a private message to another user
  socket.on('sendPrivateMessage', ({ recipientId, content }) => {
    // Check if the recipient exists
    if (users[recipientId]) {
      // Create a message object
      const message = {
        id: Date.now(),
        sender: socket.id,
        senderName: users[socket.id].username,
        recipient: recipientId,
        recipientName: users[recipientId].username,
        content,
        timestamp: new Date().toISOString()
      };
      
      // Store the message
      privateMessages.push(message);
      
      // Send the message to both the sender and recipient
      socket.emit('newPrivateMessage', message);
      io.to(recipientId).emit('newPrivateMessage', message);
      
      console.log(`Private message sent from ${users[socket.id].username} to ${users[recipientId].username}`);
    } else {
      // If recipient doesn't exist, send an error
      socket.emit('error', 'Recipient not found');
    }
  });

  // Event: Get all messages for a specific group
  socket.on('getGroupMessages', (groupId) => {
    // Check if the group exists and the user is a member
    if (groups[groupId] && groups[groupId].members.includes(socket.id)) {
      // Filter messages for this group
      const messages = groupMessages.filter(msg => msg.groupId === groupId);
      
      // Send messages back to the requesting user
      socket.emit('groupMessageHistory', { groupId, messages });
      
      console.log(`Group message history requested for ${groups[groupId].name}`);
    } else {
      // If user is not authorized, send an error
      socket.emit('error', 'You are not authorized to view messages from this group');
    }
  });

  // Event: Get all private messages between two users
  socket.on('getPrivateMessages', (otherUserId) => {
    // Filter messages that involve both users
    const messages = privateMessages.filter(msg => 
      (msg.sender === socket.id && msg.recipient === otherUserId) || 
      (msg.sender === otherUserId && msg.recipient === socket.id)
    );
    
    // Send messages back to the requesting user
    socket.emit('privateMessageHistory', { userId: otherUserId, messages });
    
    console.log(`Private message history requested between ${users[socket.id].username} and ${users[otherUserId]?.username}`);
  });

  // Event: Get list of all users
  socket.on('getUserList', () => {
    socket.emit('userList', Object.values(users));
  });

  // Event: Get list of all groups the user is a member of
  socket.on('getMyGroups', () => {
    // Filter groups where the user is a member
    const userGroups = Object.values(groups).filter(group => 
      group.members.includes(socket.id)
    );
    
    // Send back the list of groups
    socket.emit('myGroups', userGroups);
  });

  // Event: User disconnects
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    
    // Remove user from all groups
    Object.values(groups).forEach(group => {
      group.members = group.members.filter(id => id !== socket.id);
    });
    
    // Remove empty groups
    Object.keys(groups).forEach(groupId => {
      if (groups[groupId].members.length === 0) {
        delete groups[groupId];
      }
    });
    
    // Delete the user
    delete users[socket.id];
    
    // Update all clients with the new user list
    io.emit('userList', Object.values(users));
  });
});

// Define port for the server
const PORT = process.env.PORT || 5000;

// Start the server
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});