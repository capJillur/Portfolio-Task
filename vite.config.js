
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' 
export default defineConfig({
  
  plugins: [
    react(), // must be listed first — processes JSX before any other plugins run
  ],

  server: {
    
    historyApiFallback: true,
  },
})
