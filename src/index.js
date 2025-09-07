const express = require('express');

const app = express();

const PORT = 3000;

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'Hello world' });
});

app.get('/health', (_req, res) => {
  res.json({ message: 'Health check end point', status: 'ok' });
});

const server = app.listen(PORT, () => {
  console.info(`Server is running on port: ${PORT}`);
});

process.on('SIGTERM', () => {
  gracefulShutdown('SIGTERM');
});

process.on('SIGINT', () => {
  gracefulShutdown('SIGINT');
});

function gracefulShutdown(signal) {
  console.log(`${signal} signal received.`);
  server.close(() => {
    console.log('Closed out remaining connections');
    process.exit(0);
  });
}
