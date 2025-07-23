import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '@emotion/react';
import './reset.css';
import './index.css';
import App from './App.tsx';
import { theme } from './theme/theme.ts';

createRoot(document.getElementById('root')!).render(
    <ThemeProvider theme={theme}>
        <StrictMode>
            <App />
        </StrictMode>
    </ThemeProvider>,
);
