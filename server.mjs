import express from 'express';
import { pathToFileURL } from 'node:url';
import { createApp } from './lib/app.mjs';

const app = express();
app.use(createApp());

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 4700);
  app.listen(port, () => {
    console.log(`Release QA Assistant listening on http://localhost:${port}`);
  });
}

export default app;