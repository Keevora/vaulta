
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App.tsx';
import './styles/index.css';
import { 
  AuthProvider, 
  AppProvider, 
  ThemeProvider, 
  ToastProvider 
} from './app/providers';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <AppProvider>
        <ThemeProvider defaultTheme="dark" attribute="class">
          <ToastProvider>
            <App />
          </ToastProvider>
        </ThemeProvider>
      </AppProvider>
    </AuthProvider>
  </StrictMode>
);
  