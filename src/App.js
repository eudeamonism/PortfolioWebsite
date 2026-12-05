import { useEffect } from "react";
import { Box } from "@chakra-ui/react";
import { Navigate, Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import { inject } from "@vercel/analytics";
import Experience from "./screens/About";
import NavBar from "./screens/NavBar";
import Projects from "./screens/Projects";
import { ColorModeSwitcher } from "./components/ColorModeSwitcher";

function RouteScroll() {
  const { key, hash } = useLocation();
  const action = useNavigationType();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView?.();
    } else if (action !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [key, hash, action]);

  return null;
}

function App() {
  inject();
  return (
    <>
      <NavBar />
      <RouteScroll />
      <Routes>
        <Route path="/" element={<Experience />} />
        <Route path="/about" element={<Navigate to="/" replace />} />
        <Route path="/skills" element={<Navigate to="/projects#skills" replace />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Navigate to="/#contact" replace />} />
      </Routes>
      <Box as="footer" maxW="container.xl" mx="auto" px={{ base: 4, md: 8 }} pb={6} textAlign="right">
        <ColorModeSwitcher m={0} fontSize="lg" />
      </Box>
    </>
  );
}

export default App;
