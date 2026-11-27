import { useState } from "react";
import "./App.css";
export default function Button() {

  const [darkMode, setDarkMode] = useState(false);

  function handleToggle() {
    setDarkMode(!darkMode);
  }

  return (
    <div className={darkMode ? "dark" : "light"}>
      <h1>{darkMode ? "Dark Mode" : "Light Mode"}</h1>

      <p>
        {darkMode
          ? "Dark theme is currently active."
          : "Light theme is currently active."}
      </p>

      <button onClick={handleToggle}>
        {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      </button>
    </div>
  );

}
