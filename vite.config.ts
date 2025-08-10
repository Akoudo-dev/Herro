    // vite.config.ts
    import { defineConfig } from 'vite';
    import tailwindcss from '@tailwindcss/vite';
    import react from '@vitejs/plugin-react'; // If using React plugin

    export default defineConfig({
      plugins: [
        react(), // Add this if you're using @vitejs/plugin-react
        tailwindcss(),
      ],
    });