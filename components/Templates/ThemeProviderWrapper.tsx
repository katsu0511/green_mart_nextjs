'use client';

import { Theme, createTheme, ThemeProvider } from '@mui/material/styles';
import { createContext, useMemo, useEffect } from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import CssBaseline from '@mui/material/CssBaseline';

type ThemeContext = {
  theme: Theme,
};

export const ThemeContext = createContext<ThemeContext | undefined>(undefined);

export function ThemeProviderWrapper({ children }: { children: React.ReactNode }) {
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          primary: { main: '#2e7d32', light: '#e8f5e9', contrastText: '#333333' },
          secondary: { main: '#256b29', light: '#a5d6a7', contrastText: '#666666' },
          background: { default: '#ffffff', paper: '#f7f9f7' },
          error: { main: '#d32f2f' },
          warning: { main: '#f57c00' },
        },
        components: {
          MuiButton: {
            styleOverrides: {
              root: {
                textTransform: 'none',
              },
            },
          },
        },
      }),
    []
  );

  useEffect(() => {
    const root = document.documentElement;
    const primaryColor = theme.palette.primary.main;
    const primaryLight = theme.palette.primary.light;
    const primaryText = theme.palette.primary.contrastText;
    const secondaryColor = theme.palette.secondary.main;
    const secondaryBorder = theme.palette.secondary.light;
    const secondaryText = theme.palette.secondary.contrastText;
    const primaryBackground = theme.palette.background.default;
    const secondaryBackground = theme.palette.background.paper;
    root.style.setProperty('--color-primary', primaryColor);
    root.style.setProperty('--light-primary', primaryLight);
    root.style.setProperty('--text-primary', primaryText);
    root.style.setProperty('--color-secondary', secondaryColor);
    root.style.setProperty('--color-border', secondaryBorder);
    root.style.setProperty('--text-secondary', secondaryText);
    root.style.setProperty('--background-primary', primaryBackground);
    root.style.setProperty('--background-secondary', secondaryBackground);
    root.style.setProperty('--danger', theme.palette.error.main);
    root.style.setProperty('--warning', theme.palette.warning.main);
  }, [theme]);

  return (
    <AppRouterCacheProvider>
      <ThemeContext.Provider value={{theme}}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {children}
        </ThemeProvider>
      </ThemeContext.Provider>
    </AppRouterCacheProvider>
  );
}
