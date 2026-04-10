import { useContext } from "react";
import { ThemeContext, UserContext, LangContext } from "./Context";

function App() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { user, setUser } = useContext(UserContext);
  const { lang, setLang } = useContext(LangContext);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center gap-6 
  ${theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-200"}`}
    >
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 w-80 text-center">
        <h1 className="text-2xl font-bold mb-4">Settings Panel</h1>

        <p className="text-lg">
          Theme: <span className="font-semibold">{theme}</span>
        </p>
        <p className="text-lg">
          User: <span className="font-semibold">{user.name}</span>
        </p>
        <p className="text-lg">
          Language: <span className="font-semibold">{lang}</span>
        </p>

        <div className="flex flex-col gap-3 mt-6">
          <button
            onClick={toggleTheme}
            className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition"
          >
            Toggle Theme
          </button>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => setLang("en")}
              className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition"
            >
              EN
            </button>

            <button
              onClick={() => setLang("fr")}
              className="bg-purple-500 hover:bg-purple-600 text-white py-2 px-4 rounded-lg transition"
            >
              FR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
