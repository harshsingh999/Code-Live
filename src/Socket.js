import { io } from 'socket.io-client';

export const initSocket = () => {
  const backendFromEnv = import.meta.env.VITE_BACKEND_URL;
  const backend = backendFromEnv || 'http://localhost:5000';

  console.log('[initSocket] import.meta.env.VITE_BACKEND_URL =', backendFromEnv);
  console.log('[initSocket] using backend URL =', backend);

  return io(backend, {
    forceNew: true,
    reconnectionAttempts: Infinity,
    timeout: 10000,
    transports: ['websocket', 'polling'],
  });
};
