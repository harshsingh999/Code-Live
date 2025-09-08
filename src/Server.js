import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { ACTIONS } from './Actions.js';

const app = express();
const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    methods: ["GET", "POST"],
  },
});

const userSocketMap = {};

function getAllConnectedClients(roomId) {
  return Array.from(io.sockets.adapter.rooms.get(roomId) || []).map(
    socketId => ({
      socketId,
      username: userSocketMap[socketId],
    })
  );
}

io.on('connection', socket => {
  console.log('socket connected', socket.id);

  socket.on(ACTIONS.JOIN, ({ roomId, username }) => {
    userSocketMap[socket.id] = username;
    socket.join(roomId);

    const clients = getAllConnectedClients(roomId);
    clients.forEach(({ socketId }) => {
      io.to(socketId).emit(ACTIONS.JOINED, {
        clients,
        username,
        socketId: socket.id,
      });
    });
  });

  socket.on('disconnect', () => {
    const username = userSocketMap[socket.id];
    delete userSocketMap[socket.id];
    io.emit(ACTIONS.DISCONNECTED, { socketId: socket.id, username });
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
