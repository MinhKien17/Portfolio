import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { AuroraBackground } from "./components/layout/AuroraBackground";
import LoadingScreen from "./components/layout/LoadingScreen";
import Header from "./components/layout/Header";
import ScrollToTop from "./components/layout/ScrollToTop";
import HomePage from "./pages/Home/HomePage";

const GeneralPage = lazy(() => import("./pages/General/GeneralPage"));
const ProjectsPage = lazy(() => import("./pages/Projects/ProjectsPage"));
const ProjectDetailPage = lazy(
  () => import("./pages/Projects/ProjectDetailPage"),
);
const UpdatesPage = lazy(() => import("./pages/Updates/UpdatesPage"));
const UpdateDetailPage = lazy(() => import("./pages/Updates/UpdateDetailPage"));

function shouldShowSplash(pathname: string): boolean {
  if (typeof window === "undefined" || pathname !== "/") return false;
  try {
    return !sessionStorage.getItem("splashSeen");
  } catch {
    return true;
  }
}

export default function App() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const isUpdates = pathname === "/updates";
  const hidePageScrollbar =
    pathname === "/general" ||
    pathname === "/projects" ||
    pathname === "/updates";
  const [showSplash, setShowSplash] = useState(() => shouldShowSplash(pathname));
  const [ready, setReady] = useState(() => !showSplash);

  useEffect(() => {
    document.documentElement.classList.remove("splash-pending");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "scrollbar-hidden",
      hidePageScrollbar,
    );
    document.body.classList.toggle("scrollbar-hidden", hidePageScrollbar);
    return () => {
      document.documentElement.classList.remove("scrollbar-hidden");
      document.body.classList.remove("scrollbar-hidden");
    };
  }, [hidePageScrollbar]);

  const handleSplashComplete = useCallback(() => {
    try {
      sessionStorage.setItem("splashSeen", "1");
    } catch {
      /* storage unavailable: splash may show again next reload */
    }
    setShowSplash(false);
  }, []);

  const handleSplashExited = useCallback(() => {
    setReady(true);
  }, []);

  return (
    <MotionConfig reducedMotion="never">
      <LanguageProvider>
        <AnimatePresence onExitComplete={handleSplashExited}>
            {showSplash && (
              <LoadingScreen key="splash" onComplete={handleSplashComplete} />
            )}
          </AnimatePresence>
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          >
            <AuroraBackground className="min-h-screen">{null}</AuroraBackground>
          </div>
          <div
            aria-hidden={!ready || undefined}
            inert={!ready || undefined}
            data-ready={ready ? "true" : undefined}
            className={`site-frame text-fg${isHome ? " site-frame--home" : ""}${isUpdates ? " site-frame--updates" : ""}`}
          >
            <ScrollToTop />
            <Header />
            <main
              id="main"
              className={
                isHome ? "home-main" : isUpdates ? "updates-main" : undefined
              }
            >
              <Suspense fallback={null}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/general" element={<GeneralPage />} />
                  <Route path="/projects" element={<ProjectsPage />} />
                  <Route
                    path="/projects/:projectId"
                    element={<ProjectDetailPage />}
                  />
                  <Route path="/updates" element={<UpdatesPage />} />
                  <Route
                    path="/updates/:updateId"
                    element={<UpdateDetailPage />}
                  />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </main>
          </div>
      </LanguageProvider>
    </MotionConfig>
  );
}
