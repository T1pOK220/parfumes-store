import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/variables.css'
import App from './App.tsx'
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from './providers/query-client.provider.ts';
import { AppProvider } from "./context/app-provider";
createRoot(document.getElementById('root')!).render(
  <QueryClientProvider  client={queryClient}>
    <AppProvider>
       <StrictMode>
         <App />
     </StrictMode>
    </AppProvider>
  </QueryClientProvider>
)
