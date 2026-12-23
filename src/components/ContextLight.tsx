import { createContext, useContext } from "react";

// create context
const ThemeContext = createContext("light");

// child component (uses context)
function Child() {
  const theme = useContext(ThemeContext);
  return <p>Theme: {theme}</p>;
}

// wrapper component (exports everything)
export default function ThemeWrapper() {
  return (
    <ThemeContext.Provider value="dark">
      <h2>Inside Theme Wrapper</h2>
      <Child />
    </ThemeContext.Provider>
  );
}
