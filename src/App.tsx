import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Layout } from './components/Layout';
import { PageTransition } from './components/MotionPrimitives';
import { OverviewPage } from './pages/OverviewPage';

const WorksPage = lazy(() =>
  import('./pages/WorksPage').then(({ WorksPage }) => ({ default: WorksPage }))
);
const PracticePage = lazy(() =>
  import('./pages/PracticePage').then(({ PracticePage }) => ({ default: PracticePage }))
);
const InquirePage = lazy(() =>
  import('./pages/InquirePage').then(({ InquirePage }) => ({ default: InquirePage }))
);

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
      <Suspense
        fallback={
          <div
            className="min-h-screen w-full bg-[#FAF9F6]"
            aria-label="Loading page"
          />
        }
      >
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
      </Suspense>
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
