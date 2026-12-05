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
          background: { default: '#ffffff' },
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
    const primaryBackground = theme.palette.background.default;
    const danger = theme.palette.error.main;
    const warning = theme.palette.warning.main;
    const shadow = '0 2px 8px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04)';
    const shadowLg = '0 8px 24px rgba(0, 0, 0, 0.12)';
    root.style.setProperty('--primary', primaryColor);
    root.style.setProperty('--primary-hover', '#256b29');
    root.style.setProperty('--primary-light', primaryLight);
    root.style.setProperty('--primary-border', '#a5d6a7');
    root.style.setProperty('--text', primaryText);
    root.style.setProperty('--text-light', '#666666');
    root.style.setProperty('--text-muted', '#888888');
    root.style.setProperty('--bg', primaryBackground);
    root.style.setProperty('--bg-secondary', '#f7f9f7');
    root.style.setProperty('--border', '#e0e0e0');
    root.style.setProperty('--border-light', '#eeeeee');
    root.style.setProperty('--danger', danger);
    root.style.setProperty('--warning', warning);
    root.style.setProperty('--shadow', shadow);
    root.style.setProperty('--shadow-lg', shadowLg);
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
