import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';

import Home from './pages/Home';
import Navbar from './components/Navbar';
import ProjectDetail from './pages/ProjectDetail';
import SarthiAiCaseStudy from './pages/SarthiAiCaseStudy';
import Playground from './pages/Playground';
import Designs from './pages/Designs';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    // AnimatePresence initial={false} keeps SSR/first-paint at opacity: 1 while still animating route changes
    <AnimatePresence initial={false} mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <Home />
            </motion.div>
          }
        />
        <Route path="/project/sarthi-ai" element={<SarthiAiCaseStudy />} />
        <Route path="/case-study/sarthi-ai" element={<SarthiAiCaseStudy />} />
        <Route path="/sarthi-ai" element={<SarthiAiCaseStudy />} />
        <Route path="/project/:id" element={<ProjectDetail />} />
        <Route path="/playground" element={<Playground />} />
        <Route path="/designs" element={<Designs />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div style={styles.appWrapper}>
        <Navbar />
        <AnimatedRoutes />
      </div>
    </MotionConfig>
  );
}

const styles = {
  appWrapper: {
    minHeight: '100svh',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    background: 'var(--bg)',
    overflowX: 'hidden',
  },
};
