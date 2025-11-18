import React, { createContext, useState, useEffect } from "react";

export const ThemeContext = createContext();

export default function ThemeContextProvider({ children }) {
    const validThemes = ["light", "dark"];

    const [theme, setTheme] = useState(() => {
        const storedTheme = localStorage.getItem("theme");
        return validThemes.includes(storedTheme) ? storedTheme : "light";
    });

    useEffect(() => {
        localStorage.setItem("theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}
