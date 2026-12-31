import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/payments-workspace/',
  plugins: [react()],
});
