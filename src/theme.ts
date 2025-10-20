import { createTheme } from '@mui/material/styles';

// Argon Dashboard Material-UI theme configuration
const theme = createTheme({
  palette: {
    primary: {
      main: '#5e72e4',
      light: '#7889e8',
      dark: '#4150c0',
      contrastText: '#fff',
    },
    secondary: {
      main: '#8392ab',
      light: '#99a8c0',
      dark: '#5e6d89',
      contrastText: '#fff',
    },
    success: {
      main: '#2dce89',
      light: '#57d8a1',
      dark: '#20a56c',
    },
    info: {
      main: '#11cdef',
      light: '#40d7f2',
      dark: '#0ca5c2',
    },
    warning: {
      main: '#fb6340',
      light: '#fc8266',
      dark: '#f93d12',
    },
    error: {
      main: '#f5365c',
      light: '#f75e7d',
      dark: '#d71e42',
    },
    background: {
      default: '#f7fafc',
      paper: '#ffffff',
    },
    text: {
      primary: '#32325d',
      secondary: '#8898aa',
    },
  },
  typography: {
    fontFamily: '"Open Sans", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '3rem',
      fontWeight: 600,
      lineHeight: 1.25,
      color: '#32325d',
      letterSpacing: '-0.02em',
    },
    h2: {
      fontSize: '2.25rem',
      fontWeight: 600,
      lineHeight: 1.3,
      color: '#32325d',
      letterSpacing: '-0.01em',
    },
    h3: {
      fontSize: '1.875rem',
      fontWeight: 600,
      lineHeight: 1.375,
      color: '#32325d',
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.375,
      color: '#32325d',
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.375,
      color: '#32325d',
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
      lineHeight: 1.5,
      color: '#32325d',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.5,
      color: '#525f7f',
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
      color: '#8898aa',
    },
    button: {
      fontWeight: 600,
      fontSize: '0.875rem',
      textTransform: 'none',
      letterSpacing: '0.025em',
    },
  },
  shape: {
    borderRadius: 8,
  },
  shadows: [
    'none',
    '0px 2px 12px -4px rgba(0, 0, 0, 0.05)',
    '0px 4px 20px -4px rgba(0, 0, 0, 0.1)',
    '0px 8px 40px -4px rgba(0, 0, 0, 0.15)',
    '0px 2px 4px -1px rgba(0, 0, 0, 0.06)',
    '0px 4px 6px -1px rgba(0, 0, 0, 0.1)',
    '0px 10px 15px -3px rgba(0, 0, 0, 0.1)',
    '0px 20px 25px -5px rgba(0, 0, 0, 0.1)',
    '0px 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0px 2px 12px -4px rgba(0, 0, 0, 0.05)',
    '0px 4px 20px -4px rgba(0, 0, 0, 0.1)',
    '0px 8px 40px -4px rgba(0, 0, 0, 0.15)',
    '0px 2px 4px -1px rgba(0, 0, 0, 0.06)',
    '0px 4px 6px -1px rgba(0, 0, 0, 0.1)',
    '0px 10px 15px -3px rgba(0, 0, 0, 0.1)',
    '0px 20px 25px -5px rgba(0, 0, 0, 0.1)',
    '0px 25px 50px -12px rgba(0, 0, 0, 0.25)',
    '0px 2px 12px -4px rgba(0, 0, 0, 0.05)',
    '0px 4px 20px -4px rgba(0, 0, 0, 0.1)',
    '0px 8px 40px -4px rgba(0, 0, 0, 0.15)',
    '0px 2px 4px -1px rgba(0, 0, 0, 0.06)',
    '0px 4px 6px -1px rgba(0, 0, 0, 0.1)',
    '0px 10px 15px -3px rgba(0, 0, 0, 0.1)',
    '0px 20px 25px -5px rgba(0, 0, 0, 0.1)',
    '0px 25px 50px -12px rgba(0, 0, 0, 0.25)',
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '0.375rem',
          textTransform: 'none',
          fontWeight: 600,
          padding: '0.625rem 1.25rem',
          fontSize: '0.875rem',
          letterSpacing: '0.025em',
          boxShadow: '0 4px 6px rgba(50, 50, 93, 0.11), 0 1px 3px rgba(0, 0, 0, 0.08)',
          transition: 'all 0.15s ease',
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: '0 7px 14px rgba(50, 50, 93, 0.1), 0 3px 6px rgba(0, 0, 0, 0.08)',
          },
        },
        contained: {
          background: 'linear-gradient(87deg, #5e72e4 0, #825ee4 100%)',
          '&:hover': {
            background: 'linear-gradient(87deg, #5e72e4 0, #825ee4 100%)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '0.375rem',
          boxShadow: '0 0 2rem 0 rgba(136, 152, 170, 0.15)',
          border: '0',
          overflow: 'visible',
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '1.5rem',
          '&:last-child': {
            paddingBottom: '1.5rem',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: '0.375rem',
          boxShadow: '0 0 2rem 0 rgba(136, 152, 170, 0.15)',
        },
        elevation1: {
          boxShadow: '0 0 2rem 0 rgba(136, 152, 170, 0.15)',
        },
      },
    },
  },
});

export default theme;
