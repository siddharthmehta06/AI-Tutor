import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, BookOpen, FileText, AlertCircle } from 'lucide-react';
import { useCourse } from '../hooks/useCourseState';
import { findSlide, lecturesData } from '../data/courseData';
import katex from 'katex';

export function LectureViewer() {
  const { selectedSlide, setSelectedSlide, closeLectureViewer } = useCourse();

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLectureViewer();
      }
    };
    if (selectedSlide) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSlide, closeLectureViewer]);

  if (!selectedSlide) return null;

  // Navigation within lecture
  const currentWeek = selectedSlide.week || 1;
  const currentLecture = lecturesData.find((l) => l.week === currentWeek) || lecturesData[0];
  const totalSlides = currentLecture.slides.length;
  const currentSlideNum = selectedSlide.slide_number;

  const handlePrev = () => {
    if (currentSlideNum > 1) {
      const prevSlide = findSlide(currentWeek, currentSlideNum - 1);
      if (prevSlide) setSelectedSlide(prevSlide);
    }
  };

  const handleNext = () => {
    if (currentSlideNum < totalSlides) {
      const nextSlide = findSlide(currentWeek, currentSlideNum + 1);
      if (nextSlide) setSelectedSlide(nextSlide);
    }
  };

  // Render LaTeX helper
  const renderFormulaHtml = (formulaStr) => {
    try {
      return { __html: katex.renderToString(formulaStr, { displayMode: true, throwOnError: false }) };
    } catch {
      return { __html: formulaStr };
    }
  };

  return (
    <AnimatePresence>
      <div
        className="lecture-viewer-backdrop"
        onClick={closeLectureViewer}
        role="dialog"
        aria-modal="true"
        aria-label="Lecture Viewer Drawer"
      >
        <motion.div
          className="lecture-viewer-drawer"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="lecture-viewer-header">
            <button
              className="btn btn-icon"
              onClick={closeLectureViewer}
              aria-label="Close Lecture Viewer"
              id="close-lecture-viewer-btn"
            >
              <X size={20} />
            </button>

            <div className="slide-badge-container">
              <span className="slide-badge slide-badge-week">Week {currentWeek}</span>
              <span className="slide-badge slide-badge-number">
                Slide {currentSlideNum} / {totalSlides}
              </span>
            </div>
          </div>

          {/* Body */}
          <div className="lecture-viewer-body">
            <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              {currentLecture.title}
            </div>

            <h2 className="slide-title">{selectedSlide.title}</h2>

            {/* Bullets */}
            {selectedSlide.bullets && selectedSlide.bullets.length > 0 && (
              <div className="slide-bullets">
                {selectedSlide.bullets.map((bullet, idx) => (
                  <div key={idx} className="slide-bullet-item">
                    <span className="bullet-dot">•</span>
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Formulas */}
            {selectedSlide.formulas && selectedSlide.formulas.length > 0 && (
              <div className="slide-formula-box">
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--formula-purple)', textTransform: 'uppercase', marginBottom: '8px' }}>
                  📐 Formula
                </div>
                {selectedSlide.formulas.map((form, fIdx) => (
                  <div
                    key={fIdx}
                    dangerouslySetInnerHTML={renderFormulaHtml(form)}
                    style={{ overflowX: 'auto' }}
                  />
                ))}
              </div>
            )}

            {/* Figure description if present */}
            {selectedSlide.figure && (
              <div style={{ background: '#F1F5F9', padding: '14px', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  📊 Figure Description
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)' }}>
                  {selectedSlide.figure.description}
                </p>
              </div>
            )}

            {/* Professor Notes */}
            {selectedSlide.notes && (
              <div className="slide-notes-box">
                <div style={{ fontWeight: 700, marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FileText size={15} /> Professor Notes
                </div>
                <div>{selectedSlide.notes}</div>
              </div>
            )}
          </div>

          {/* Footer Controls */}
          <div className="lecture-viewer-footer">
            <button
              className="btn btn-secondary"
              onClick={handlePrev}
              disabled={currentSlideNum <= 1}
              id="prev-slide-btn"
            >
              <ChevronLeft size={18} /> Previous
            </button>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)', alignSelf: 'center' }}>
              Slide {currentSlideNum} of {totalSlides}
            </span>
            <button
              className="btn btn-secondary"
              onClick={handleNext}
              disabled={currentSlideNum >= totalSlides}
              id="next-slide-btn"
            >
              Next <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
