// const express = require('express');
// const app = express();
// const http = require('http');
// const server = http.createServer(app);
// const { Server } = require("socket.io");
// const io = new Server(server);

// app.get('/', (req, res) => {
//   res.sendFile(__dirname + '/index.html');
// });

// io.on('connection', (socket) => {
//   socket.on('chat message', (msg) => {
// io.emit("Chat Message : " ,msg);
//     console.log('message: ' + msg);
//   });
// });


// io.on('connection', (socket) => {
//   console.log('a user connected');
//   socket.on('disconnect', () => {
//     console.log('user disconnected');
//   });
// });

// server.listen(8005
//   , () => {
//   console.log('listening on *:8005');
// });



const express = require('express');
const app = express();

const http = require('http');
const server = http.createServer(app);

const { Server } = require('socket.io');
const io = new Server(server);

// Display HTML page
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// Handle Socket.IO connection
io.on('connection', (socket) => {

  console.log('User connected:', socket.id);

  // Receive message from frontend
  socket.on('chat message', (msg) => {

    // Create message object
    const messageData = {
      message: msg,
      senderId: socket.id,
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    console.log('Message:', msg);

    // Send message to all connected users
    io.emit('chat message', messageData);

  });

  // Handle user disconnection
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });

});

// Start server
server.listen(8005, () => {
  console.log('Listening on *:8005');
});
