import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractTasksWithGemini } from './lib/extract-tasks.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '10mb' }));

app.post('/api/extract-tasks', async (req, res) => {
  const result = await extractTasksWithGemini(req.body);
  return res.status(result.status).json(result.body);
});

app.use(express.static(__dirname));

app.use((_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Porodomo listening on http://0.0.0.0:${PORT}`);
});
