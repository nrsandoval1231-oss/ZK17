import { copyFile, writeFile } from 'node:fs/promises';

const videos = [
  '/media/zephyr-cinematic.mp4',
  '/media/zephyr-monochrome-full.mp4',
  '/media/zephyr-senior-season-football-1.mp4',
  '/media/zephyr-senior-season-football-1-desktop.mp4',
  '/media/zephyr-qb-recruiting-reel.mp4',
];

await copyFile('scripts/dev-preview-video-worker.mjs', 'out/_worker.js');
await writeFile('out/_routes.json', `${JSON.stringify({ version: 1, include: [...videos, '/film', '/film/'], exclude: [] })}\n`);
console.log('Prepared Cloudflare Pages worker and route manifest.');
