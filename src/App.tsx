import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Layout } from './components/Layout';
import { PageTransition } from './components/MotionPrimitives';
import { OverviewPage } from './pages/OverviewPage';
import { WorksPage } from './pages/WorksPage';
import { PracticePage } from './pages/PracticePage';
import { InquirePage } from './pages/InquirePage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <OverviewPage />
            </PageTransition>
          }
        />
        <Route
          path="/works"
          element={
            <PageTransition>
              <WorksPage />
            </PageTransition>
          }
        />
        <Route
          path="/practice"
          element={
            <PageTransition>
              <PracticePage />
            </PageTransition>
          }
        />
        <Route
          path="/inquire"
          element={
            <PageTransition>
              <InquirePage />
            </PageTransition>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <AnimatedRoutes />
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}
