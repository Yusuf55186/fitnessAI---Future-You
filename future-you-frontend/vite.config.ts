import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
        
  headers: {
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' 'sha256-Z2/iFzh9VMlVkEOar1f/oSHWwQk3ve1qk/C2WdsC4Xk='",
    "style-src 'self' 'unsafe-inline'",
    "connect-src 'self' http://localhost:8080",
    "img-src 'self' http://localhost:8080",
    "object-src 'none'",
    "base-uri 'self'",
    
  ].join('; ')
}
    },
  
})
