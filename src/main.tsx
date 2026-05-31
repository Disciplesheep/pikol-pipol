import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './i18n';
import App from './App';
import { QueryProvider }     from '@/providers/QueryProvider';
import { AuthProvider }      from '@/providers/AuthProvider';
import { ToastContainer }    from '@/components/ui/Toast';
import { PWAUpdatePrompt }   from '@/components/ui/PWAUpdatePrompt';
import { initTheme }         from '@/store/themeStore';
import { initAnalytics }     from '@/services/analytics';
import { initCrashReporting } from '@/services/crashReporting';

initTheme();
initAnalytics();
initCrashReporting();

const root = document.getElementById('root');
if (!root) throw new Error('Root element not found.');

createRoot(root).render(
  <StrictMode>
    <QueryProvider>
      <AuthProvider>
        <App />
        <ToastContainer />
        <PWAUpdatePrompt />
      </AuthProvider>
    </QueryProvider>
  </StrictMode>,
);
