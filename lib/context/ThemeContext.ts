import { Theme } from '@mui/material/styles';
import { createContext } from 'react';

type ThemeContext = {
  theme: Theme,
};

const ThemeContext = createContext<ThemeContext | undefined>(undefined);

export default ThemeContext;
