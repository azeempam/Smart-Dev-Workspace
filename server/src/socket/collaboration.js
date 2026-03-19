export function registerCollaborationHandlers(io) {
  io.on('connection', (socket) => {
    socket.on('join-room', ({ roomId, userName }) => {
      if (!roomId) {
        return;
      }

      socket.join(roomId);
      socket.to(roomId).emit('user-joined', {
        socketId: socket.id,
        userName: userName || 'anonymous',
      });
    });

    socket.on('code-change', (payload) => {
      const { roomId, filePath, content, cursor } = payload || {};
      if (!roomId || !filePath) {
        return;
      }

      socket.to(roomId).emit('code-change', {
        roomId,
        filePath,
        content: typeof content === 'string' ? content : '',
        cursor: cursor || null,
      });
    });

    socket.on('fs-event', (payload) => {
      const { roomId } = payload || {};
      if (!roomId) {
        return;
      }

      socket.to(roomId).emit('fs-event', payload);
    });
  });
}
