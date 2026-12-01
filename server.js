import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ENTRY_HTML = path.join(__dirname, 'bunpou-studio-offline.html');

app.use('/assets/images', express.static(path.join(__dirname, 'src', 'assets', 'images'), {
  maxAge: '1h',
}));

app.use('/assets/aistudio', express.static(path.join(__dirname, 'public', 'assets', 'aistudio'), {
  maxAge: '1h',
}));

app.get('/', (_req, res) => {
  res.sendFile(ENTRY_HTML);
});

app.get('/bunpou-studio-offline.html', (_req, res) => {
  res.sendFile(ENTRY_HTML);
});

app.get('/kanjikaku-app', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'assets', 'aistudio', 'kanjikaku-offline__3__f9428e15.html'));
});

app.use((_req, res) => {
  res.sendFile(ENTRY_HTML);
});

app.listen(PORT, HOST, () => {
  console.log(`Bunpou Studio server listening on http://${HOST}:${PORT}`);
});
