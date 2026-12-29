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

"use client";

import { Label, SwitchButton, SwitchField } from "react-aria-components";

export function DarkModeToggle() {
    return (
        <SwitchField className="flex items-center gap-2">
            <SwitchButton className="group inline-flex h-6 w-11 cursor-pointer items-center rounded-full bg-gray-400 p-0.5 transition-colors data-[selected]:bg-green-500">
                <span className="h-5 w-5 rounded-full bg-white shadow transition-transform group-data-[selected]:translate-x-5" />
            </SwitchButton>
            <Label className="cursor-pointer select-none">Darkmode</Label>
        </SwitchField>
    );
}