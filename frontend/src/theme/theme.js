import { createTheme } from '@mui/material/styles';
export const theme = createTheme({
  cssVariables: true, // Habilita variáveis CSS nativas modernas
  palette: {
    mode: 'light', // Alterne para 'dark' se quiser o modo escuro padrão
    primary: {
      main: '#124750', // Sua cor primária personalizada
      secundary: '#ffffff',
      hover:'b2d8d8'
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    button: {
      textTransform: 'none', // Remove letras maiúsculas automáticas dos botões
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true, // Remove sombras padrão dos botões
      },
      styleOverrides: {
        root: {
          borderRadius: '12px',
          width:'150px'
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          width:'300px'
        },
      },
    },
  },
});
