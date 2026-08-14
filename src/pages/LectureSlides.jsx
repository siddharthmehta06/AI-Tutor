import React, { useState, useEffect } from 'react';
import '../styles/chat.css';
import { lecturesData } from '../data/courseData';
import { useCourse } from '../hooks/useCourseState';
import { BookOpen, ChevronRight, FileText } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

export function LectureSlides() {
  const { openLectureViewer, setPageBackHandler } = useCourse();
  const [selectedDeck, setSelectedDeck] = useState(null);

  const handleOpenSlide = (weekNum, slideNum) => {
    openLectureViewer(weekNum, slideNum);
  };

  // Tell the Navbar what to do when the back arrow is pressed.
  // When a deck is open: go back to deck list.
  // When at deck list: navigate(-1) as normal (handled by Navbar default).
  useEffect(() => {
    if (selectedDeck) {
      setPageBackHandler(() => () => setSelectedDeck(null));
    } else {
      setPageBackHandler(null);
    }
    return () => setPageBackHandler(null);
  }, [selectedDeck, setPageBackHandler]);

  return (
    <div className="page-container has-bottom-nav">
      <h1 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }} id="lecture-slides-title">
        📚 Lecture Slides & Notes
      </h1>

      {!selectedDeck ? (
        /* Decks View */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} id="lecture-decks-list">
          {lecturesData.map((lecture) => (
            <Card
              key={lecture.lecture_id}
              interactive
              onClick={() => setSelectedDeck(lecture)}
              id={`deck-card-${lecture.lecture_id}`}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--lecture-orange-bg)',
                      color: 'var(--lecture-orange)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '1rem',
                      flexShrink: 0
                    }}
                  >
                    W{lecture.week}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--lecture-orange)' }}>
                      Week {lecture.week} Deck • {lecture.slides.length} Slides
                    </div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {lecture.title}
                    </div>
                  </div>
                </div>
                <ChevronRight size={20} style={{ color: 'var(--text-secondary)' }} />
              </div>
            </Card>
          ))}
        </div>
      ) : (
        /* Slides List View inside selected deck */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} id="slides-list-view">
          <div style={{ background: 'var(--surface-accent)', border: '1px solid var(--primary-light)', padding: '16px 20px', borderRadius: 'var(--radius-card)' }}>
            <span className="slide-badge slide-badge-week">Week {selectedDeck.week} Deck</span>
            <h2 style={{ fontSize: '1.3rem', color: 'var(--primary-dark)', marginTop: '6px' }}>
              {selectedDeck.title}
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {selectedDeck.slides.map((slide) => (
              <div
                key={slide.slide_number}
                className="question-card"
                onClick={() => handleOpenSlide(selectedDeck.week, slide.slide_number)}
                id={`slide-item-${selectedDeck.week}-${slide.slide_number}`}
              >
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--surface-accent)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    flexShrink: 0
                  }}
                >
                  {slide.slide_number}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                    📄 Slide {slide.slide_number}: {slide.title}
                  </div>
                  {slide.formulas && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--formula-purple)', fontWeight: 600, marginLeft: '4px' }}>
                      📐 Formula included
                    </span>
                  )}
                </div>
                <ChevronRight size={18} style={{ color: 'var(--text-muted)' }} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
