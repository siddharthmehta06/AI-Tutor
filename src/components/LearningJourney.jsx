import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, ChevronDown, Check, Circle, Dot } from 'lucide-react';
import { courseConcepts } from '../data/courseData';

export function LearningJourney() {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const completedCount = courseConcepts.filter((c) => c.status === 'completed').length;
  const currentConcept = courseConcepts.find((c) => c.status === 'current') || courseConcepts[4];
  const progressPercent = Math.round((completedCount / courseConcepts.length) * 100);

  return (
    <div style={{ position: 'relative', width: '100%', zIndex: 35 }} ref={containerRef}>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button
          className={`journey-trigger-btn ${isOpen ? 'active' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle Learning Journey"
          id="learning-journey-toggle-btn"
        >
          <Compass size={16} />
          <span>Learning Journey</span>
          <ChevronDown
            size={14}
            style={{
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 200ms ease'
            }}
          />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="journey-dropdown"
            initial={{ opacity: 0, y: -20, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -20, scaleY: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            style={{ transformOrigin: 'top center' }}
          >
            <div className="journey-topic-header">
              <div>
                <div className="journey-topic-title">Current Learning Topic</div>
                <div className="journey-topic-name">{currentConcept.name}</div>
              </div>
              <span className="concept-status-icon concept-status-current" title="In Progress">
                ●
              </span>
            </div>

            <div className="journey-concepts-list">
              {courseConcepts.map((concept) => {
                let isCompleted = concept.status === 'completed';
                let isCurrent = concept.status === 'current';
                return (
                  <div key={concept.id} className="concept-item">
                    <div
                      className={`concept-status-icon ${
                        isCompleted
                          ? 'concept-status-completed'
                          : isCurrent
                          ? 'concept-status-current'
                          : 'concept-status-grey'
                      }`}
                    >
                      {isCompleted ? '✓' : isCurrent ? '●' : '○'}
                    </div>
                    <span
                      style={{
                        fontWeight: isCurrent ? 700 : 500,
                        color: isCurrent
                          ? 'var(--text-primary)'
                          : isCompleted
                          ? 'var(--text-primary)'
                          : 'var(--text-muted)'
                      }}
                    >
                      {concept.name}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="journey-progress-container">
              <div className="progress-bar-track">
                <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
              </div>
              <div className="progress-meta">
                <span>{completedCount} / {courseConcepts.length} Concepts Covered</span>
                <span>{progressPercent}% Complete</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
