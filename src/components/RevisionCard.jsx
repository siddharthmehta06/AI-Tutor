import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, HelpCircle } from 'lucide-react';
import { CitationChip } from './CitationChip';
import { FormulaCard } from './FormulaCard';
import { useCourse } from '../hooks/useCourseState';

export function RevisionCard({ questionData, onClose }) {
  const { openLectureViewer } = useCourse();

  if (!questionData) return null;

  const handleOpenLecture = () => {
    if (questionData.citation) {
      openLectureViewer(questionData.citation);
    }
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
        <motion.div
          className="revision-modal-card"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="btn btn-icon modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem', marginBottom: '8px' }}>
            <HelpCircle size={16} /> REVISION CONCEPT
          </div>

          <h3 style={{ fontSize: '1.2rem', marginBottom: '14px', color: 'var(--text-primary)' }}>
            {questionData.question}
          </h3>

          <div style={{ fontSize: '0.95rem', color: 'var(--text-primary)', lineHeight: 1.6, marginBottom: '16px' }}>
            {questionData.answer}
          </div>

          {questionData.formula && (
            <FormulaCard formula={questionData.formula} title="Formula Reference" />
          )}

          {questionData.citation && (
            <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Source Lecture:
                </div>
                <CitationChip citation={questionData.citation} />
              </div>

              <button
                className="btn btn-secondary"
                onClick={handleOpenLecture}
                style={{ fontSize: '0.85rem' }}
                id="modal-open-lecture-btn"
              >
                <BookOpen size={15} /> Open Lecture
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
