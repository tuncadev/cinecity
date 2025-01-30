import React, { useEffect, useState } from "react";

export const Test = () => {
  const [theme, setTheme] = useState(() => {
    // Retrieve the theme from localStorage (or default to "light")
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    // Save the theme as a plain string
    localStorage.setItem("theme", theme);

    // Update the <html> element's class
    const htmlElement = document.documentElement;
    htmlElement.classList.remove("light", "dark");
    htmlElement.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return (
    <>
      <button
        onClick={toggleTheme}
        className="p-4 bg-gray-300 dark:bg-gray-700 text-black dark:text-white"
      >
        Toggle Theme
      </button>
      <div className="p-4 bg-gray-100 text-black dark:bg-gray-800 dark:text-white">
        This is a test for dark mode.
      </div>
    </>
  );
};
