import { Navigate, Route, Routes } from "react-router-dom";
import { inject } from "@vercel/analytics";
import Experience from "./screens/About";
import Skills from "./screens/Skills";
import NavBar from "./screens/NavBar";
import Projects from "./screens/Projects";

function App() {
  inject();
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Experience />} />
        <Route path="/about" element={<Navigate to="/" replace />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Navigate to="/#contact" replace />} />
      </Routes>
    </>
  );
}

export default App;
