import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

function listMp3Files(dirPath) {
  try {
    if (!fs.existsSync(dirPath)) return [];
    return fs
      .readdirSync(dirPath)
      .filter((f) => f.toLowerCase().endsWith('.mp3'))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  } catch {
    return [];
  }
}

function scanPublicMedia() {
  const mediaRoot = path.resolve(process.cwd(), 'public', 'media');
  return {
    root: listMp3Files(mediaRoot),
    scenic: listMp3Files(path.join(mediaRoot, 'scenic')),
    battle: listMp3Files(path.join(mediaRoot, 'battle')),
    bosses: listMp3Files(path.join(mediaRoot, 'bosses')),
  };
}

function scanPublicModels() {
  const modelsRoot = path.resolve(process.cwd(), 'public', 'models');
  try {
    if (!fs.existsSync(modelsRoot)) return [];
    return fs
      .readdirSync(modelsRoot)
      .filter((f) => f.toLowerCase().endsWith('.glb'))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  } catch {
    return [];
  }
}

export default defineConfig({
  base: process.env.VERCEL ? '/' : '/InkBlade/',
  define: {
    __INKBLADE_MEDIA_FILES__: JSON.stringify(scanPublicMedia()),
    __INKBLADE_MODEL_FILES__: JSON.stringify(scanPublicModels()),
  },
  server: {
    port: 5173,
    open: false,
  },
  build: {
    target: 'es2022',
    sourcemap: false,
  },
});
