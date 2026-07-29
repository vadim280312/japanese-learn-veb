import { Routes, Route } from "react-router-dom";
import { useApp } from "./context/AppContext";

import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Lessons from "./pages/Lesson";
import LessonDetail from "./pages/LessonDetail";
import Flashcards from "./pages/Flashcards";
import Kanji from "./pages/Kanji";
import Grammar from "./pages/Grammar";
import Dictionary from "./pages/Dictionary";
import Quiz from "./pages/Quiz";
import Settings from "./pages/Settings";


function App() {
  const { darkMode } = useApp();

  return (
    <div
      className={darkMode ? "dark" : ""}
      style={{
        minHeight: "100vh",
        background: "var(--bg)",
      }}
    >
      <Navbar />

      <main className="container page">
        <Routes>

          <Route 
            path="/" 
            element={<Dashboard />} 
          />

          <Route 
            path="/lessons" 
            element={<Lessons />} 
          />

          <Route 
            path="/lessons/:id" 
            element={<LessonDetail />} 
          />

          <Route 
            path="/flashcards" 
            element={<Flashcards />} 
          />

          <Route 
            path="/kanji" 
            element={<Kanji />} 
          />

          <Route 
            path="/grammar" 
            element={<Grammar />} 
          />

          <Route 
            path="/dictionary" 
            element={<Dictionary />} 
          />

          <Route 
            path="/quiz" 
            element={<Quiz />} 
          />

          <Route 
            path="/settings" 
            element={<Settings />} 
          />

        </Routes>
      </main>

    </div>
  );
}


export default App;