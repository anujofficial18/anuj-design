import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

// Import Pages
import Home from './pages/Home';
import ProjectDetail from './pages/ProjectDetail';
import SarthiAiCaseStudy from './pages/SarthiAiCaseStudy';
import Playground from './pages/Playground';

// Import Components
import Navbar from './components/Navbar';
import PageLoader from './components/PageLoader';

import { DemoOne } from './components/ui/demo';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    // AnimatePresence monitors components leaving the virtual DOM
    <AnimatePresence mode="wait">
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
        <Route path="/demo" element={<DemoOne />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [loaderFinished, setLoaderFinished] = React.useState(false);

  return (
    <Router>
      {!loaderFinished && <PageLoader onComplete={() => setLoaderFinished(true)} />}
      <div style={styles.appWrapper}>
        <Navbar />
        <AnimatedRoutes />
      </div>
    </Router>
  );
}

const styles = {
  appWrapper: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    background: '#FFFFFF', // Same uniform background as the content column
    overflowX: 'hidden',
  }
};

