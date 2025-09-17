import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const app = express();
const server = createServer(app);
const io = new Server(server);

app.use(express.static('public')); 

io.on('connection', (socket) => {
  socket.username = `Anon${Math.floor(Math.random() * 1000)}`;
  console.log(`${socket.username} connected`);
  socket.currentRoom = null;
  socket.on('set username', (name) => {
    socket.username = name || socket.username;
    socket.emit('username set', socket.username);
    console.log(`Username set: ${socket.username}`);
  });
  socket.on('join room', (room) => {
    if (socket.currentRoom) {
      socket.leave(socket.currentRoom);
      console.log(`${socket.username} left ${socket.currentRoom}`);
    }
    socket.join(room);
    socket.currentRoom = room;
    console.log(`${socket.username} joined room: ${room}`);
    socket.emit('system message', `You joined room: ${room}`);
    socket.to(room).emit('system message', `${socket.username} joined the room`);
  });
  socket.on('chat message', ({ room, message }) => {
    io.to(room).emit('chat message', {
      user: socket.username,
      text: message
    });
  });
});
server.listen(3000, () => {
  console.log('server running at http://localhost:3000');
});