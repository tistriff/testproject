import React, { useCallback, useMemo, useState } from "react";

export const LoginContext = React.createContext(Boolean);

export function LoginContextProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const logIn = useCallback(() => {
    console.log("test");
    setIsLoggedIn(true);
  }, []);
  const logOut = useCallback(() => {
    setIsLoggedIn(false);
  }, []);

  const vorname = "Test";
  const nachname = "User";

  const value = useMemo(
    () => ({
      isLoggedIn,
      logIn,
      logOut,
      vorname,
      nachname
    }),
    [isLoggedIn, logIn, logOut, vorname, nachname]
  );

  // wrap the context around all children
  return (
    <LoginContext.Provider value={value}>{children}</LoginContext.Provider>
  );
}