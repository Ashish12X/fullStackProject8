import { useState } from 'react'
import { ThemeContext, UserContext, LangContext } from './Context';

export default function ApplicationProvider({children}) {
    const [theme, setTheme] = useState("light");
    const [user, setUser] = useState({name:"Guest"});
    const [lang, setLang] = useState("en");

    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === "light" ? "dark" : "light");
    }

  return(
    <ThemeContext.Provider value={{theme, toggleTheme}}>
        <UserContext.Provider value={{user, setUser}}>
            <LangContext.Provider value={{lang, setLang}}>
                {children}
            </LangContext.Provider>
        </UserContext.Provider>
    </ThemeContext.Provider>
  )
}