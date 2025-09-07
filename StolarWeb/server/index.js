import express from 'express';
import { createServer as createViteServer } from 'vite';
import apiRoutes from './routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// API routes
app.use('/api', apiRoutes);

// Create Vite server in middleware mode
const vite = await createViteServer({
  server: { middlewareMode: true },
  root: 'client',
  resolve: {
    alias: {
      '@': '/src',
      '@assets': '/attached_assets', 
      '@shared': '/shared'
    }
  }
});

app.use(vite.ssrFixStacktrace);
app.use(vite.middlewares);

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://0.0.0.0:${PORT}`);
});

// Bind frontend to port 5000 for compatibility
const frontendPort = 5000;
app.listen(frontendPort, '0.0.0.0', () => {
  console.log(`Frontend server running on http://0.0.0.0:${frontendPort}`);
});