import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { pwa } from './pwa-plugin.ts';

// Relative Pfade, damit die Seite unter jedem GitHub-Pages-Unterordner läuft.
export default defineConfig({ base: './', plugins: [react(), pwa()] });
