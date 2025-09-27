const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017/chatdb';
mongoose.connect(mongoUrl).then(() => console.log('MongoDB connected'));

// Message schema
const Message = mongoose.model('Message', new mongoose.Schema({
  user: String,
  message: String,
  timestamp: { type: Date, default: Date.now }
}));

// Routes
app.get('/', (req, res) => {
  res.send('Chat Backend Running');
});

// Server + Socket.io
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  console.log('a user connected');

  socket.on('chat message', async (msg) => {
    const newMsg = new Message({ user: msg.user, message: msg.text });
    await newMsg.save();
    io.emit('chat message', newMsg);
  });

  socket.on('disconnect', () => {
    console.log('user disconnected');
  });
});

server.listen(5000, () => console.log('Backend running on port 5000'));
