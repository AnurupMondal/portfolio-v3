import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { lazy, Suspense, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/common/ScrollToTop";
import CursorBackground from "./components/common/CursorBackground";
import CommandPalette from "./components/common/CommandPalette";
import SecretCodeIndicator from "./components/common/SecretCodeIndicator";
import { useSecretCode } from "./hooks/useSecretCode";

const ResumePage = lazy(() => import("./pages/ResumePage"));
const GamerPage = lazy(() => import("./pages/GamerPage"));

// Restores deep links that public/404.html rewrote to "/?/path&query" (spa-github-pages)
function RedirectHandler() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!location.search.startsWith("?/")) return;
    const [path, ...query] = location.search.slice(1).split("&");
    const decode = (s: string) => s.replace(/~and~/g, "&");
    const search = query.length ? `?${query.map(decode).join("&")}` : "";
    navigate(decode(path) + search + location.hash, { replace: true });
  }, [location.search, location.hash, navigate]);

  return null;
}

// Secret Code Handler Component
function SecretCodeHandler() {
  const navigate = useNavigate();
  const [showIndicator, setShowIndicator] = useState(false);

  const handleSecretUnlocked = () => {
    setShowIndicator(true);

    // Navigate after a short delay to show the indicator
    setTimeout(() => {
      navigate('/gamer');
      setShowIndicator(false);
    }, 2000);
  };

  // Listen for the secret code: G-A-M-E-R
  useSecretCode(['g', 'a', 'm', 'e', 'r'], handleSecretUnlocked);

  return <SecretCodeIndicator isVisible={showIndicator} />;
}

function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <CursorBackground />
        <Router basename="/portfolio-v3">
          <RedirectHandler />
          <SecretCodeHandler />
          <ScrollToTop />
          <CommandPalette />
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="resume" element={<ResumePage />} />
                <Route path="*" element={<NotFound />} />
              </Route>
              {/* Secret Gamer page - outside Layout for full-screen experience */}
              <Route path="/gamer" element={<GamerPage />} />
            </Routes>
          </Suspense>
        </Router>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
