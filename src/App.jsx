import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CourseProvider } from './hooks/useCourseState';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { LectureViewer } from './components/LectureViewer';
import { Home } from './pages/Home';
import { Chat } from './pages/Chat';
import { RevisionHub } from './pages/RevisionHub';
import { LectureSlides } from './pages/LectureSlides';
import { CourseMap } from './pages/CourseMap';
import { ChatHistory } from './pages/ChatHistory';

import './styles/global.css';
import './styles/components.css';
import './styles/pages.css';
import './styles/chat.css';

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
};

const pageTransition = { duration: 0.22, ease: 'easeInOut' };

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={pageTransition}
        style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/history" element={<ChatHistory />} />
          <Route path="/revision" element={<RevisionHub />} />
          <Route path="/lectures" element={<LectureSlides />} />
          <Route path="/map" element={<CourseMap />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <CourseProvider>
      <BrowserRouter>
        <div className="app-layout" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <AnimatedRoutes />
          {/* Global Reusable Lecture Viewer Drawer */}
          <LectureViewer />
          {/* Mobile Bottom Navigation */}
          <BottomNav />
        </div>
      </BrowserRouter>
    </CourseProvider>
  );
}
