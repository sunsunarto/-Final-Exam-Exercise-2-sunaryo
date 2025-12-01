import { createContext, useContext, useMemo, useState } from 'react';

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light'); // "light" | "dark"
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('Guest');
  const [selectedCategory, setSelectedCategory] = useState(''); // default filter for books

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      isLoggedIn,
      setIsLoggedIn,
      userName,
      setUserName,
      selectedCategory,
      setSelectedCategory,
    }),
    [theme, isLoggedIn, userName, selectedCategory]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
