import { createContext, useContext } from 'react';

const ThemeContext = createContext({
    dark: false,
    setDark: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export default ThemeContext;
