'use strict'
const socket = io();
let currentRoom = 'life';

// Join Room 1
document.getElementById('life').onclick = () => {
  currentRoom = 'life';
  socket.emit('join room', currentRoom);
};

// Join Room 2
document.getElementById('game').onclick = () => {
  currentRoom = 'game';
  socket.emit('join room', currentRoom);
};

// Set a custom username
document.getElementById('setNameBtn').onclick = () => {
  const name = document.getElementById('usernameInput').value.trim();
  if (name) {
    socket.emit('set username', name);
  }
};

// Sending messages (with room info)
const form = document.getElementById('form');
const input = document.getElementById('input');
const messages = document.getElementById('messages');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (input.value) {
    socket.emit('chat message', { room: currentRoom, message: input.value });
    input.value = '';
  }
});
socket.on('system message', (msg) => {
  const item = document.createElement('li');
  item.textContent = `[SYSTEM]: ${msg}`;
  item.style.fontStyle = 'italic';
  messages.appendChild(item);
});

// Receiving messages
socket.on('chat message', (data) => {
  const item = document.createElement('li');
  item.textContent = `${data.user}: ${data.text}`;
  messages.appendChild(item);
});
