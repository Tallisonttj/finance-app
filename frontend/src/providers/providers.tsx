'use client';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from '../theme/theme'; // Ajuste o caminho se o seu theme.js estiver em outro lugar
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> {/* Normaliza o CSS e aplica o fundo padrão do tema */}
      {children}
    </ThemeProvider>
  );
}
