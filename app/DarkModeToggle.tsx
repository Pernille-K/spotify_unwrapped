
// "use client";

// import { useEffect, useState } from "react";
// import Toggle from "react-toggle";
// import "./DarkModeToggle.css";

// export const DarkModeToggle = () => {
//   const [isDark, setIsDark] = useState(() => {
//     return window.matchMedia("(prefers-color-scheme: dark)").matches;
//   });

//   useEffect(() => {
//     const body = document.body;
//     if (isDark) {
//       body.classList.remove("light-mode");
//       body.classList.add("dark-mode");
//     } else {
//       body.classList.remove("dark-mode");
//       body.classList.add("light-mode");
//     }
//   }, [isDark]);

//   return (
//     <Toggle
//       checked={isDark}
//       onChange={({ target }) => setIsDark(target.checked)}
//       icons={{ checked: "🌙", unchecked: "☀️" }}
//       aria-label="Dark mode toggle"
//     />
//   );
// };
