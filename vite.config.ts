import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative Pfade, damit die Seite unter jedem GitHub-Pages-Unterordner läuft.
export default defineConfig({ base: './', plugins: [react()] });
